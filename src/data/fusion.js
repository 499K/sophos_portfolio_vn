window.SP = window.SP || {};

(function () {
  'use strict';

  var ALL_MODELS = ['model-customers', 'model-partners', 'model-sophos'];
  var PARTNER_SOPHOS_MODELS = ['model-partners', 'model-sophos'];
  var SOPHOS_ONLY_MODELS = ['model-sophos'];

  var managementModels = [
    {
      id: 'model-customers',
      kind: 'model',
      nature: 'management-model',
      enName: 'Managed by Customers',
      viTitle: 'Khách hàng trực tiếp quản trị & vận hành',
      viBadge: 'Mô hình tự vận hành',
      tierId: null,
      groupId: null,
      tierOrder: 0,
      accentColor: '#005BC8',
      iconKey: 'ciso-advantage',
      managementModels: ['model-customers'],
      officialRef: 'Bảng điều khiển Sophos Fusion (fusion.sophos.com) — Phân quyền RBAC & SecOps nội bộ',
      shortSummary:
        'Đội ngũ IT và SOC nội bộ của doanh nghiệp trực tiếp cấu hình chính sách, theo dõi cảnh báo và điều tra sự cố trên giao diện Sophos Fusion.',
      headline:
        'Đội ngũ IT/SOC nội bộ chủ động kiểm soát toàn bộ chính sách phòng thủ và quy trình điều tra.',
      highlights: [
        'Quản trị tập trung các điểm kiểm soát Endpoint, Firewall, Email, Identity và Access trên một bảng điều khiển.',
        'Tùy chỉnh quy tắc phát hiện, truy vấn săn tìm mối đe dọa và kịch bản phản ứng tự động trong XDR / EDR.',
        'Phân quyền theo vai trò (RBAC) và bảo vệ truy cập quản trị bằng xác thực đa yếu tố (MFA).',
        'Linh hoạt kích hoạt thêm dịch vụ Sophos MDR hoặc Incident Response khi cần hỗ trợ chuyên gia.'
      ],
      details: {
        overview:
          'Trong mô hình Managed by Customers, đội ngũ IT hoặc SecOps nội bộ nắm toàn quyền vận hành hằng ngày trên Sophos Fusion. Từ việc thiết lập chính sách chống ransomware, quản lý tường lửa đến điều tra chuỗi tấn công đa miền trên Unified Context Lake, mọi thao tác đều thực hiện tập trung với sự hỗ trợ của Agentic AI.',
        capabilities: [
          'Quản lý chính sách bảo mật và độ chuẩn cấu hình hệ thống (Account Health Check) trên toàn tổ chức.',
          'Điều tra nguyên nhân gốc rễ (Root Cause Analysis), chạy truy vấn Live Discover/Response và XDR Threat Analysis Center.',
          'Tích hợp log từ hơn 500 công cụ bên thứ ba vào Unified Context Lake phục vụ giám sát và lưu trữ tuân thủ.'
        ],
        architectureRole:
          'Vận hành trực tiếp tầng Threat Prevention and Controls và khai thác dữ liệu từ Threat Intelligence cùng Unified Context Lake.',
        managementRelevance:
          'Phù hợp với tổ chức đã có đội ngũ IT/SOC chuyên trách muốn giữ toàn quyền kiểm soát quy trình và dữ liệu vận hành.',
        licensingOrScope:
          'Áp dụng cho mọi giấy phép sản phẩm tự quản trị (Endpoint, Firewall, Email, Workspace Protection, EDR, XDR, ITDR, NDR, Next-Gen SIEM, CISO Advantage).'
      },
      relatedProductIds: ['sophos-endpoint', 'sophos-firewall', 'sophos-xdr', 'sophos-edr'],
      relatedFusionIds: ['model-partners', 'model-sophos', 'tier-threat-prevention']
    },
    {
      id: 'model-partners',
      kind: 'model',
      nature: 'management-model',
      enName: 'Managed by Partners',
      viTitle: 'Đối tác & MSP quản trị đa khách hàng',
      viBadge: 'Mô hình đối tác / MSP',
      tierId: null,
      groupId: null,
      tierOrder: 0,
      accentColor: '#1D4ED8',
      iconKey: 'workspace-protection',
      managementModels: ['model-partners'],
      officialRef: 'Sophos Fusion Partner / MSP Flex — Quản trị đa khách hàng (Multi-tenant)',
      shortSummary:
        'Đối tác công nghệ và nhà cung cấp dịch vụ quản lý (MSP) giám sát, chuẩn hóa chính sách và hỗ trợ vận hành an ninh cho nhiều khách hàng trên cùng một nền tảng.',
      headline:
        'Cho phép đối tác triển khai, giám sát và cung cấp dịch vụ an ninh mạng theo mô hình đa khách hàng linh hoạt.',
      highlights: [
        'Quản trị tập trung nhiều hạ tầng khách hàng độc lập với cơ chế tách biệt dữ liệu (multi-tenant isolation).',
        'Chuẩn hóa mẫu chính sách bảo mật, cấu hình tường lửa và thiết bị đầu cuối cho từng phân khúc doanh nghiệp.',
        'Hỗ trợ mô hình thanh toán linh hoạt theo tháng qua chương trình MSP Flex.',
        'Kết hợp cùng Sophos CISO Advantage và Advisory Services để cung cấp dịch vụ tư vấn vCISO định kỳ.'
      ],
      details: {
        overview:
          'Mô hình Managed by Partners hỗ trợ các đối tác giải pháp và MSP vận hành an ninh mạng chuyên nghiệp cho khách hàng doanh nghiệp. Đối tác có thể triển khai nhanh, theo dõi cảnh báo tập trung, thực hiện đánh giá định kỳ (QBR) và mở rộng dịch vụ giá trị gia tăng trên Sophos Fusion.',
        capabilities: [
          'Tạo và nhân bản bộ chính sách chuẩn cho các khách hàng mới mà vẫn tách biệt hoàn toàn dữ liệu và quyền truy cập từng tenant.',
          'Phối hợp cùng Sophos MDR ở chế độ Collaborate hoặc kết hợp CISO Advantage để vận hành dịch vụ vCISO.',
          'Quản lý cấp phép linh hoạt theo nhu cầu thực tế từng tháng thông qua MSP Flex.'
        ],
        architectureRole:
          'Kết nối giữa khách hàng doanh nghiệp và năng lực công nghệ lẫn dịch vụ chuyên sâu của Sophos Fusion.',
        managementRelevance:
          'Phù hợp cho doanh nghiệp muốn đồng hành cùng đối tác địa phương hiểu rõ hạ tầng và quy trình nghiệp vụ của mình.',
        licensingOrScope:
          'Hỗ trợ triển khai qua đối tác ủy quyền với gói thuê bao 1–3 năm hoặc MSP Flex hằng tháng.'
      },
      relatedProductIds: ['sophos-mdr', 'sophos-ciso-advantage', 'sophos-xdr', 'sophos-firewall'],
      relatedFusionIds: ['model-customers', 'model-sophos', 'srv-professional-services']
    },
    {
      id: 'model-sophos',
      kind: 'model',
      nature: 'management-model',
      enName: 'Managed by Sophos',
      viTitle: 'Đội ngũ chuyên gia Sophos vận hành 24/7',
      viBadge: 'Mô hình Sophos vận hành',
      tierId: null,
      groupId: null,
      tierOrder: 0,
      accentColor: '#0A2472',
      iconKey: 'mdr',
      managementModels: ['model-sophos'],
      officialRef: 'Sophos MDR / Sophos Managed Risk / Sophos Incident Response & Advisory Services',
      shortSummary:
        'Các chuyên gia SOC, săn tìm mối đe dọa, ứng phó sự cố (DFIR) và quản lý lỗ hổng của Sophos trực tiếp vận hành giám sát và phản ứng thay mặt doanh nghiệp.',
      headline:
        'Chuyển giao công tác giám sát và ứng phó an ninh mạng 24/7/365 cho đội ngũ chuyên gia SOC Sophos kết hợp Agentic AI.',
      highlights: [
        'Giám sát, săn tìm mối đe dọa và ứng phó sự cố liên tục 24/7/365 trên hạ tầng Sophos và hơn 500 tích hợp bên thứ ba.',
        'Agentic AI tự động xử lý ~52% vụ việc đủ điều kiện trong thời gian trung bình ~89 giây dưới sự giám sát của chuyên gia.',
        'Khách hàng chủ động chọn mức độ ủy quyền phản ứng: Authorize, Collaborate hoặc Notify.',
        'Bao gồm các dịch vụ chuyên sâu như Sophos MDR, Managed Risk, Incident Response và Advisory Services.'
      ],
      details: {
        overview:
          'Với mô hình Managed by Sophos, doanh nghiệp tiếp cận trực tiếp năng lực vận hành SOC của các chuyên gia an ninh mạng Sophos toàn cầu. Đội ngũ này không chỉ cảnh báo mà còn chủ động cô lập thiết bị, vô hiệu hóa phiên đăng nhập bị chiếm đoạt, điều tra nguyên nhân gốc rễ và hỗ trợ ưu tiên vá lỗ hổng.',
        capabilities: [
          'Vận hành SOC 24/7/365: phát hiện, điều tra và ngăn chặn tấn công ngoài giờ hành chính, cuối tuần và ngày lễ.',
          'Mở rộng với Sophos Managed Risk (Powered by Tenable) để chuyên gia rà soát và xếp hạng ưu tiên lỗ hổng.',
          'Sẵn sàng kích hoạt đội ứng phó khẩn cấp (DFIR) và kiểm thử tấn công chủ động từ Sophos Advisory Services.'
        ],
        architectureRole:
          'Vận hành trọn vẹn Tầng 1 (SERVICES) dựa trên dữ liệu Unified Context Lake và tình báo Sophos X-Ops.',
        managementRelevance:
          'Phù hợp cho mọi doanh nghiệp thiếu nhân sự trực SOC 24/7 hoặc muốn bổ sung năng lực săn tìm và ứng phó sự cố chuyên sâu.',
        licensingOrScope:
          'Thực hiện qua các dịch vụ có thuê bao/hợp đồng như Sophos MDR, MDR Plus, Managed Risk, Incident Response và Advisory Services.'
      },
      relatedProductIds: ['sophos-mdr', 'sophos-managed-risk', 'sophos-xdr', 'sophos-next-gen-siem'],
      relatedFusionIds: ['model-customers', 'model-partners', 'tier-services']
    }
  ];

  var tiers = [
    {
      id: 'tier-services',
      kind: 'tier',
      nature: 'architecture',
      enName: 'SERVICES',
      viTitle: 'Tầng 1: Dịch vụ an ninh mạng do chuyên gia vận hành & tư vấn',
      viBadge: 'Tầng kiến trúc #1',
      tierId: 'tier-services',
      groupId: null,
      tierOrder: 1,
      layout: 'split-2',
      accentColor: '#1334E6',
      iconKey: 'advisory',
      managementModels: PARTNER_SOPHOS_MODELS,
      officialRef: 'Sophos Managed Services & Sophos Advisory Services',
      shortSummary:
        'Tầng dịch vụ chuyên gia của Sophos Fusion, kết hợp dịch vụ vận hành liên tục (Managed Services) và dịch vụ kiểm thử, đánh giá chủ động (Advisory Services).',
      headline:
        'Kết hợp đội ngũ chuyên gia 24/7 và các chuyên gia tấn công giả lập để vừa phòng thủ liên tục vừa chủ động tìm lỗ hổng trước tin tặc.',
      highlights: [
        'Managed Services: Sophos MDR 24/7, Incident Response khẩn cấp, Vulnerability Management (Managed Risk) và Professional Services.',
        'Advisory Services: Penetration Testing, Security Assessments, Red Team Exercises và Incident Readiness.',
        'Vận hành liền mạch trên dữ liệu Unified Context Lake và nguồn tin tình báo Sophos X-Ops.',
        'Linh hoạt triển khai theo từng gói dịch vụ hoặc qua hợp đồng dự phòng Security Services Retainer.'
      ],
      details: {
        overview:
          'Tầng SERVICES bổ sung yếu tố con người chuyên sâu lên trên hệ thống công nghệ của Sophos Fusion. Nếu Managed Services đảm nhiệm giám sát liên tục, quản lý lỗ hổng, triển khai chuẩn và ứng phó sự cố 24/7, thì Advisory Services cung cấp các đợt kiểm thử xâm nhập, diễn tập Red Team và chuẩn bị sẵn sàng ứng phó.',
        capabilities: [
          'Phản ứng sự cố và săn tìm mối đe dọa 24/7/365 xuyên suốt hạ tầng Sophos lẫn bên thứ ba.',
          'Phát hiện và ưu tiên xử lý bề mặt tấn công bên ngoài lẫn nội bộ dựa trên rủi ro thực tế.',
          'Kiểm thử xâm nhập thực chiến, đánh giá Active Directory và diễn tập đối kháng Red Team.'
        ],
        architectureRole:
          'Đóng vai trò tầng dịch vụ chuyên gia trên cùng của kiến trúc Sophos Fusion, tiếp nhận cảnh báo đã gắn ngữ cảnh từ Tầng 2–4 và phản hồi ngược lại quy tắc phòng thủ.',
        managementRelevance:
          'Chủ yếu vận hành theo mô hình Managed by Sophos, phối hợp chặt chẽ cùng đội ngũ nội bộ của khách hàng và đối tác.',
        licensingOrScope:
          'Gồm các gói dịch vụ thuê bao (MDR, Managed Risk), gói triển khai/TAM và hợp đồng dịch vụ tư vấn hoặc Security Services Retainer.'
      },
      relatedProductIds: ['sophos-mdr', 'sophos-managed-risk'],
      relatedFusionIds: ['group-managed-services', 'group-advisory-services', 'tier-threat-prevention'],
      childIds: ['group-managed-services', 'group-advisory-services'],
      groups: [
        {
          id: 'group-managed-services',
          kind: 'group',
          nature: 'category-group',
          enName: 'MANAGED SERVICES',
          viTitle: 'Dịch vụ vận hành & ứng phó an ninh mạng được quản lý',
          viBadge: 'Nhóm dịch vụ vận hành',
          tierId: 'tier-services',
          groupId: null,
          tierOrder: 1,
          gridClass: 'sp-fusion-grid--1x4',
          accentColor: '#1334E6',
          iconKey: 'mdr',
          managementModels: PARTNER_SOPHOS_MODELS,
          officialRef: 'Sophos MDR, Incident Response, Managed Risk & Professional Services',
          shortSummary:
            'Nhóm dịch vụ vận hành liên tục và hỗ trợ kỹ thuật chuyên sâu giúp doanh nghiệp duy trì phòng thủ 24/7, xử lý sự cố nhanh, quản lý lỗ hổng và tối ưu triển khai.',
          headline:
            'Đảm bảo hệ thống an ninh mạng luôn được giám sát, vá lỗ hổng đúng trọng tâm và ứng phó kịp thời mọi thời điểm.',
          highlights: [
            'MDR: giám sát, săn tìm mối đe dọa và ứng phó sự cố chủ động 24/7/365.',
            'Incident Response: đội ứng phó sự cố khẩn cấp DFIR điều tra và cô lập tấn công đang diễn ra.',
            'Vulnerability Management: dịch vụ Sophos Managed Risk (Powered by Tenable) ưu tiên vá CVE trọng yếu.',
            'Professional Services: dịch vụ triển khai chuẩn, tư vấn kiến trúc và Technical Account Manager (TAM).'
          ],
          details: {
            overview:
              'MANAGED SERVICES tập trung vào các hoạt động bảo vệ và duy trì vận hành an toàn liên tục cho doanh nghiệp. Các dịch vụ này kết hợp dữ liệu từ Unified Context Lake cùng quy trình của chuyên gia Sophos để xử lý triệt để các sự cố thực tế và lỗ hổng tồn đọng.',
            capabilities: [
              'Giám sát 24/7 đa miền kết hợp Agentic AI (~52% vụ việc tự xử lý trong ~89 giây) và chuyên gia SOC.',
              'Ứng phó khẩn cấp hoặc theo hợp đồng dự phòng (IR Retainer) để nhanh chóng loại bỏ kẻ xâm nhập.',
              'Quét và xếp hạng lỗ hổng liên tục bên ngoài (EASM) lẫn nội bộ (IASM).'
            ],
            architectureRole:
              'Nhóm bên trái của Tầng 1 (SERVICES), kết nối trực tiếp với tầng Security Operations và Controls bên dưới.',
            managementRelevance:
              'Thực thi bởi chuyên gia Sophos (Managed by Sophos) theo cấp độ ủy quyền mà khách hàng và đối tác thiết lập.',
            licensingOrScope:
              'Bao gồm các dịch vụ thuê bao (Sophos MDR, Managed Risk) và các gói dịch vụ chuyên nghiệp/ứng phó theo phạm vi hạ tầng.'
          },
          relatedProductIds: ['sophos-mdr', 'sophos-managed-risk'],
          relatedFusionIds: ['srv-mdr', 'srv-incident-response', 'srv-vulnerability-management', 'srv-professional-services'],
          childIds: ['srv-mdr', 'srv-incident-response', 'srv-vulnerability-management', 'srv-professional-services'],
          items: [
            {
              id: 'srv-mdr',
              kind: 'item',
              nature: 'service',
              enName: 'MDR',
              viTitle: 'Dịch vụ giám sát, săn tìm & ứng phó 24/7 (Sophos MDR)',
              viBadge: 'Dịch vụ quản lý 24/7',
              tierId: 'tier-services',
              groupId: 'group-managed-services',
              tierOrder: 1,
              spanRows: 1,
              accentColor: '#1334E6',
              iconKey: 'mdr',
              managementModels: PARTNER_SOPHOS_MODELS,
              officialRef: 'Sophos MDR / Sophos MDR Plus',
              shortSummary:
                'Dịch vụ phát hiện và phản ứng được quản lý 24/7/365, kết hợp Agentic AI tự động xử lý ~52% vụ việc trong ~89 giây cùng đội ngũ chuyên gia SOC săn tìm và cô lập mối đe dọa.',
              headline:
                'Phát hiện, điều tra và trực tiếp ứng phó sự cố 24/7 trên cả công cụ Sophos lẫn hơn 500 nguồn bảo mật bên thứ ba.',
              highlights: [
                'Kế thừa kinh nghiệm bảo vệ hơn 625.000 tổ chức toàn cầu; AI xử lý ~52% vụ việc trong ~89 giây.',
                'Hỗ trợ 3 chế độ phối hợp linh hoạt: Authorize (ủy quyền xử lý), Collaborate (phối hợp) hoặc Notify (cảnh báo).',
                'Tích hợp mở với hơn 500 công cụ bên thứ ba (Firewall, Cloud, Identity, Email, Endpoint hãng khác).',
                'Gói Sophos MDR Plus bổ sung ứng phó sự cố không giới hạn giờ, IR Lead chuyên trách, cam kết SLT và Breach Protection Warranty tới 1 triệu USD.'
              ],
              details: {
                overview:
                  'Sophos MDR là dịch vụ SOC 24/7/365 giúp doanh nghiệp bù đắp khoảng trống trực an ninh ngoài giờ hành chính, cuối tuần và ngày lễ. Đội ngũ chuyên gia thực hiện săn tìm mối đe dọa chủ động, cô lập thiết bị nhiễm mã độc, khóa tài khoản bị xâm nhập và điều tra nguyên nhân gốc rễ trên dữ liệu mặc định 90 ngày tại Unified Context Lake.',
                capabilities: [
                  'Săn tìm mối đe dọa chủ động (Threat Hunting) và tương quan cảnh báo đa miền trên Unified Context Lake.',
                  'Trực tiếp thực thi hành động ngăn chặn đầu–cuối thay cho đội IT nội bộ khi được ủy quyền.',
                  'Bảo hành Breach Protection Warranty lên đến 1 triệu USD (tối đa 1.000 USD mỗi thiết bị) trên gói MDR Plus theo điều kiện áp dụng.'
                ],
                architectureRole:
                  'Dịch vụ trọng tâm của nhóm MANAGED SERVICES, liên thông trực tiếp với Endpoint, XDR, ITDR, NDR và 500+ tích hợp.',
                managementRelevance:
                  'Vận hành chính theo mô hình Managed by Sophos; có thể phối hợp cùng đội IT khách hàng hoặc đối tác.',
                licensingOrScope:
                  'Cấp phép độc lập theo User và Server (1–3 năm hoặc MSP Flex hằng tháng) với 2 gói Sophos MDR và Sophos MDR Plus (đã bao gồm Endpoint/XDR).'
              },
              relatedProductIds: ['sophos-mdr', 'sophos-xdr', 'sophos-managed-risk'],
              includedFusionIds: ['ctrl-endpoint', 'secops-edr', 'secops-xdr', 'secops-soar', 'int-third-party', 'tier-unified-context-lake'],
              relatedFusionIds: ['srv-incident-response', 'srv-vulnerability-management', 'secops-xdr']
            },
            {
              id: 'srv-incident-response',
              kind: 'item',
              nature: 'service',
              enName: 'Incident Response',
              viTitle: 'Dịch vụ ứng phó sự cố khẩn cấp & điều tra số (DFIR)',
              viBadge: 'Ứng phó khẩn cấp DFIR',
              tierId: 'tier-services',
              groupId: 'group-managed-services',
              tierOrder: 1,
              spanRows: 1,
              accentColor: '#1334E6',
              iconKey: 'shield',
              managementModels: SOPHOS_ONLY_MODELS,
              officialRef: 'Sophos Incident Response / Incident Response Services Retainer',
              shortSummary:
                'Dịch vụ điều tra số và ứng phó sự cố khẩn cấp 24/7 giúp nhanh chóng cô lập cuộc tấn công đang diễn ra (ransomware, APT), loại bỏ kẻ xâm nhập và hướng dẫn phục hồi an toàn.',
              headline:
                'Can thiệp nhanh 24/7 để chặn đứng cuộc tấn công mạng đang hoạt động và xác định nguyên nhân gốc rễ.',
              highlights: [
                'Triển khai nhanh đội ngũ chuyên gia DFIR để đánh giá phạm vi xâm nhập, cô lập hệ thống và loại bỏ kẻ tấn công.',
                'Phân tích điều tra số (forensics) nhằm làm rõ điểm xâm nhập ban đầu, đường di chuyển và dữ liệu bị ảnh hưởng.',
                'Hỗ trợ kích hoạt ngay lập tức khi có sự cố hoặc ký trước hợp đồng dự phòng Incident Response / Security Services Retainer.',
                'Hợp đồng IR Retainer còn đi kèm rà soát độ chuẩn cấu hình, kiểm kê thiết bị và quét tối đa 50 IP/FQDN hướng ra Internet.'
              ],
              details: {
                overview:
                  'Khác với Incident Readiness (chuẩn bị trước sự cố), Incident Response là dịch vụ ứng phó khẩn cấp khi tổ chức đang bị tấn công hoặc nghi ngờ đã bị xâm nhập. Chuyên gia Sophos tiếp nhận bằng chứng từ máy chủ, máy trạm, tường lửa và log để xử lý triệt để mối đe dọa và lập báo cáo nguyên nhân gốc rễ (RCA).',
                capabilities: [
                  'Phân loại mức độ nghiêm trọng, cô lập các máy chủ/tài khoản bị chiếm quyền và ngăn chặn mã độc tiếp tục phát tán.',
                  'Thu thập và phân tích dấu vết tấn công nhằm bít lỗ hổng đầu vào trước khi đưa hệ thống hoạt động trở lại.',
                  'Rút ngắn thủ tục pháp lý và thời gian chờ đợi khi doanh nghiệp trang bị sẵn Retainer dự phòng.'
                ],
                architectureRole:
                  'Tuyến ứng phó khẩn cấp trong MANAGED SERVICES, sử dụng dữ liệu từ Endpoint/EDR/XDR và chia sẻ bài học xâm nhập về Sophos X-Ops (Breach Forensics).',
                managementRelevance:
                  'Thực hiện trực tiếp bởi chuyên gia DFIR của Sophos phối hợp cùng Ban lãnh đạo, pháp chế và đội IT khách hàng.',
                licensingOrScope:
                  'Sử dụng theo sự cố phát sinh khẩn cấp, qua gói Incident Response Services Retainer / Security Services Retainer, hoặc tích hợp sẵn quyền lợi ứng phó không giới hạn giờ trong Sophos MDR Plus.'
              },
              relatedProductIds: ['sophos-mdr', 'sophos-xdr', 'sophos-edr'],
              relatedFusionIds: ['srv-mdr', 'srv-incident-readiness', 'xops-breach-forensics']
            },
            {
              id: 'srv-vulnerability-management',
              kind: 'item',
              nature: 'service',
              enName: 'Vulnerability Management',
              viTitle: 'Quản lý bề mặt tấn công & ưu tiên lỗ hổng (Sophos Managed Risk)',
              viBadge: 'Dịch vụ bổ sung (Add-on)',
              tierId: 'tier-services',
              groupId: 'group-managed-services',
              tierOrder: 1,
              spanRows: 1,
              accentColor: '#1334E6',
              iconKey: 'managed-risk',
              managementModels: SOPHOS_ONLY_MODELS,
              officialRef: 'Sophos Managed Risk (Powered by Tenable)',
              shortSummary:
                'Dịch vụ quản lý lỗ hổng và bề mặt tấn công do chuyên gia Sophos vận hành trên nền tảng Tenable, giúp phát hiện tài sản lộ ra Internet và ưu tiên xử lý các lỗ hổng có nguy cơ bị khai thác cao.',
              headline:
                'Chủ động thu hẹp bề mặt tấn công và tập trung vá đúng những lỗ hổng tin tặc đang nhắm tới.',
              highlights: [
                'Phát hiện liên tục tài sản hướng ra Internet (EASM) không cần cài agent và quét bề mặt nội bộ (IASM) qua bộ quét ảo.',
                'Xếp hạng ưu tiên lỗ hổng (VPR) từ Tenable kết hợp tình báo Sophos X-Ops để lọc nhiễu so với điểm CVSS thuần túy.',
                'Cảnh báo chủ động từ chuyên gia khi xuất hiện lỗ hổng mới đang bị khai thác tích cực.',
                'Tổ chức trao đổi định kỳ cùng chuyên gia để đánh giá tiến độ khắc phục và hỗ trợ báo cáo tuân thủ.'
              ],
              details: {
                overview:
                  'Trên sơ đồ Sophos Fusion, năng lực Vulnerability Management được cung cấp thông qua dịch vụ Sophos Managed Risk (Powered by Tenable). Dịch vụ liên tục rà soát tên miền phụ, IP công khai, cổng VPN/RDP, chứng chỉ SSL và hệ thống nội bộ để giúp đội IT biết rõ lỗ hổng nào cần xử lý trước.',
                capabilities: [
                  'Đánh giá bề mặt tấn công bên ngoài (EASM) và bên trong (IASM) tập trung trên giao diện Sophos Fusion.',
                  'Xác minh đường khai thác thực tế (Exploit Path Verification) và gắn ngữ cảnh tài sản trọng yếu.',
                  'Đồng bộ dữ liệu rủi ro sang Sophos MDR để tăng cường theo dõi nếu lỗ hổng chưa thể vá ngay.'
                ],
                architectureRole:
                  'Cung cấp lớp quản lý lỗ hổng và bề mặt tấn công chủ động trong MANAGED SERVICES, bổ trợ trực tiếp cho giám sát 24/7 của MDR.',
                managementRelevance:
                  'Chuyên gia Sophos trực tiếp vận hành quét, phân loại ưu tiên và tư vấn kế hoạch vá lỗi cho đội ngũ IT của khách hàng.',
                licensingOrScope:
                  'Là gói bổ sung (Add-on) yêu cầu bắt buộc có Sophos MDR hoặc MDR Plus trước (tính phí khớp tổng User và Server).'
              },
              relatedProductIds: ['sophos-managed-risk', 'sophos-mdr', 'sophos-ciso-advantage'],
              requiresFusionIds: ['srv-mdr'],
              relatedFusionIds: ['srv-mdr', 'srv-penetration-testing', 'xops-threat-research']
            },
            {
              id: 'srv-professional-services',
              kind: 'item',
              nature: 'service',
              enName: 'Professional Services',
              viTitle: 'Dịch vụ triển khai, tư vấn kiến trúc & kỹ sư chuyên trách',
              viBadge: 'Dịch vụ triển khai & TAM',
              tierId: 'tier-services',
              groupId: 'group-managed-services',
              tierOrder: 1,
              spanRows: 1,
              accentColor: '#1334E6',
              iconKey: 'server',
              managementModels: PARTNER_SOPHOS_MODELS,
              officialRef: 'Sophos Deployment Services, Custom Consulting & Technical Account Manager (TAM / TAM Plus)',
              shortSummary:
                'Dịch vụ hỗ trợ triển khai chuẩn hóa (Endpoint, Server, Firewall), tư vấn cấu hình tùy chỉnh, rà soát độ chuẩn cấu hình có hướng dẫn và kỹ sư đồng hành chuyên trách (TAM).',
              headline:
                'Đảm bảo các giải pháp Sophos được thiết kế, cấu hình đúng chuẩn ngay từ ngày đầu và vận hành tối ưu lâu dài.',
              highlights: [
                'Deployment Services: đồng hành cài đặt, chuyển đổi chính sách (migration) và cấu hình chuẩn cho Endpoint, Server và Firewall.',
                'Technical Account Manager (TAM / TAM Plus): kỹ sư đồng hành chuyên trách hỗ trợ lập kế hoạch nâng cấp và cảnh báo tác động sản phẩm.',
                'Assisted Health Checks: rà soát cấu hình hệ thống theo khuyến nghị thực hành tốt và chuẩn CIS.',
                'Tư vấn tùy chỉnh kiến trúc bảo mật phù hợp với hạ tầng lai (hybrid) và yêu cầu vận hành riêng của doanh nghiệp.'
              ],
              details: {
                overview:
                  'Professional Services giúp rút ngắn thời gian đưa hệ thống mới vào vận hành thực tế và tránh sai sót cấu hình làm giảm hiệu quả phòng thủ. Doanh nghiệp có thể sử dụng dịch vụ cho giai đoạn triển khai ban đầu hoặc duy trì đồng hành kỹ thuật định kỳ thông qua TAM.',
                capabilities: [
                  'Lập kế hoạch triển khai và chuyển đổi cấu hình từ hệ thống bảo mật cũ sang nền tảng Sophos Fusion.',
                  'Đánh giá kiến trúc mạng, phân vùng VLAN/SD-WAN và tinh chỉnh chính sách giảm thiểu xung đột vận hành.',
                  'Cung cấp thông tin cập nhật kỹ thuật có chọn lọc và điều phối hỗ trợ xử lý các vấn đề phức tạp.'
                ],
                architectureRole:
                  'Đảm bảo các điểm kiểm soát thuộc Tầng 2 (CONTROLS & SECURITY OPERATIONS) được cấu hình tối ưu ngay từ lúc khởi tạo.',
                managementRelevance:
                  'Hỗ trợ trực tiếp đội ngũ IT khách hàng (Managed by Customers) và đối tác triển khai (Managed by Partners) trong các dự án phức tạp.',
                licensingOrScope:
                  'Cung cấp theo gói dịch vụ triển khai (Deployment Services), gói tư vấn hoặc gói thuê bao dịch vụ TAM / TAM Plus theo phạm vi dự án.'
              },
              relatedProductIds: ['sophos-endpoint', 'sophos-firewall', 'sophos-mdr', 'sophos-xdr'],
              relatedFusionIds: ['model-partners', 'srv-incident-readiness', 'tier-threat-prevention']
            }
          ]
        },
        {
          id: 'group-advisory-services',
          kind: 'group',
          nature: 'category-group',
          enName: 'ADVISORY SERVICES',
          viTitle: 'Dịch vụ tư vấn an ninh, kiểm thử xâm nhập & diễn tập chủ động',
          viBadge: 'Nhóm dịch vụ tư vấn',
          tierId: 'tier-services',
          groupId: null,
          tierOrder: 1,
          gridClass: 'sp-fusion-grid--1x4',
          accentColor: '#1334E6',
          iconKey: 'advisory',
          managementModels: PARTNER_SOPHOS_MODELS,
          officialRef: 'Sophos Advisory Services',
          shortSummary:
            'Danh mục dịch vụ chủ động do đội ngũ Sophos Red Team và chuyên gia tư vấn thực hiện dựa trên tình báo Sophos X-Ops, giúp phát hiện lỗ hổng trước khi kẻ tấn công khai thác.',
          headline:
            'Kiểm chứng khả năng phòng thủ thực tế của con người, quy trình và công nghệ thông qua góc nhìn của kẻ tấn công.',
          highlights: [
            'Penetration Testing: kiểm thử khai thác lỗ hổng chuyên sâu trên mạng ngoài, mạng nội bộ, ứng dụng web, cloud và OT.',
            'Security Assessments: đánh giá toàn diện cấu hình Active Directory, ứng dụng web và săn tìm dấu vết xâm nhập ẩn.',
            'Red Team Exercises: mô phỏng chiến dịch tấn công thực tế của các nhóm APT theo dữ liệu tình báo.',
            'Incident Readiness: chuẩn hóa kế hoạch, quy trình và hợp đồng dự phòng trước khi sự cố xảy ra.'
          ],
          details: {
            overview:
              'ADVISORY SERVICES bổ trợ cho phòng thủ bị động bằng các bài kiểm tra chủ động theo thời điểm hoặc theo hợp đồng dự phòng linh hoạt. Mọi bài kiểm thử đều được dẫn dắt bởi chuyên gia thực chiến và cập nhật kỹ thuật tấn công mới nhất từ Sophos X-Ops.',
            capabilities: [
              'Vượt qua giới hạn của công cụ quét tự động bằng kiểm thử thủ công mô phỏng chuỗi khai thác liên hoàn.',
              'Cung cấp báo cáo kỹ thuật chi tiết kèm lộ trình khắc phục cho IT và báo cáo tóm tắt cho Ban lãnh đạo.',
              'Cho phép sử dụng linh hoạt nhiều hạng mục dịch vụ thông qua quỹ giờ/đơn vị Security Services Retainer.'
            ],
            architectureRole:
              'Nhóm bên phải của Tầng 1 (SERVICES), kiểm chứng hiệu quả thực tế của toàn bộ Tầng 2 (CONTROLS & SECURITY OPERATIONS).',
            managementRelevance:
              'Thực hiện theo phạm vi ủy quyền kiểm thử (Rules of Engagement) giữa đội ngũ chuyên gia Sophos, khách hàng và đối tác.',
            licensingOrScope:
              'Cung cấp theo từng dự án kiểm thử/đánh giá cụ thể hoặc sử dụng linh hoạt qua Security Services Retainer.'
          },
          relatedProductIds: ['sophos-mdr', 'sophos-itdr', 'sophos-ciso-advantage'],
          relatedFusionIds: ['srv-penetration-testing', 'srv-security-assessments', 'srv-red-team-exercises', 'srv-incident-readiness'],
          childIds: ['srv-penetration-testing', 'srv-security-assessments', 'srv-red-team-exercises', 'srv-incident-readiness'],
          items: [
            {
              id: 'srv-penetration-testing',
              kind: 'item',
              nature: 'service',
              enName: 'Penetration Testing',
              viTitle: 'Kiểm thử xâm nhập chuyên sâu',
              viBadge: 'Dịch vụ kiểm thử tấn công',
              tierId: 'tier-services',
              groupId: 'group-advisory-services',
              tierOrder: 1,
              spanRows: 1,
              accentColor: '#1334E6',
              iconKey: 'ztna',
              managementModels: SOPHOS_ONLY_MODELS,
              officialRef: 'Sophos Advisory Services — Penetration Testing',
              shortSummary:
                'Chuyên gia Sophos mô phỏng hành vi khai thác thực tế trên hạ tầng mạng ngoài, mạng nội bộ, Wi-Fi, ứng dụng web, cloud và hệ thống IoT/OT/SCADA để tìm điểm yếu có thể bị chiếm quyền.',
              headline:
                'Chứng minh khả năng khai thác thực tế của lỗ hổng thay vì chỉ liệt kê danh sách cảnh báo từ máy quét tự động.',
              highlights: [
                'Bao phủ đa bề mặt: External, Internal, Wireless, Web Application, Cloud và môi trường IoT/OT/SCADA.',
                'Kết hợp kiểm thử thủ công chuyên sâu để phát hiện chuỗi lỗi logic nghiệp vụ và leo thang đặc quyền.',
                'Tuân thủ phạm vi kiểm thử an toàn (Rules of Engagement), tránh gây gián đoạn hệ thống vận hành thực tế (Production).',
                'Bàn giao báo cáo bằng chứng khai thác (PoC) và hướng dẫn khắc phục theo mức độ ưu tiên.'
              ],
              details: {
                overview:
                  'Penetration Testing đánh giá xem một kẻ tấn công có thể vượt qua các lớp bảo vệ hiện tại để truy cập dữ liệu nhạy cảm hay chiếm quyền điều khiển hệ thống hay không. Hoạt động này giúp doanh nghiệp đáp ứng yêu cầu kiểm toán định kỳ và củng cố kiến trúc phòng thủ.',
                capabilities: [
                  'Kiểm thử biên mạng hướng ra Internet, cổng VPN/từ xa, API, ứng dụng web và cấu hình phân tách mạng không dây.',
                  'Đánh giá đường leo thang đặc quyền bên trong mạng nội bộ và hạ tầng đám mây.',
                  'Hỗ trợ tái kiểm thử sau khi đội ngũ kỹ thuật đã hoàn tất vá lỗi.'
                ],
                architectureRole:
                  'Kiểm tra độ vững chắc của các điểm kiểm soát Endpoint, Firewall, Access, Identity và Cloud ở Tầng 2.',
                managementRelevance:
                  'Thực hiện theo lịch trình thống nhất với đội IT/SecOps nội bộ để đối chiếu kết quả phát hiện của hệ thống phòng thủ.',
                licensingOrScope:
                  'Dịch vụ tư vấn tính theo phạm vi mục tiêu kiểm thử hoặc quy đổi từ Security Services Retainer.'
              },
              relatedProductIds: ['sophos-managed-risk', 'sophos-firewall', 'sophos-ciso-advantage'],
              relatedFusionIds: ['srv-security-assessments', 'srv-red-team-exercises', 'srv-vulnerability-management']
            },
            {
              id: 'srv-security-assessments',
              kind: 'item',
              nature: 'service',
              enName: 'Security Assessments',
              viTitle: 'Đánh giá hiện trạng an ninh & săn tìm dấu vết xâm nhập',
              viBadge: 'Dịch vụ đánh giá cấu hình',
              tierId: 'tier-services',
              groupId: 'group-advisory-services',
              tierOrder: 1,
              spanRows: 1,
              accentColor: '#1334E6',
              iconKey: 'advisory',
              managementModels: SOPHOS_ONLY_MODELS,
              officialRef: 'Sophos Advisory Services — Active Directory (ADSA), Web App, Compromise & Posture Assessments',
              shortSummary:
                'Các gói đánh giá có cấu trúc nhằm phát hiện sai lệch cấu hình, điểm mù bảo mật và dấu vết xâm nhập tiềm ẩn, gồm đánh giá Active Directory (ADSA), ứng dụng web, Compromise Assessment và rà soát tuân thủ.',
              headline:
                'Phát hiện sớm sai cấu hình đặc quyền, lỗ hổng kiến trúc và nguy cơ hệ thống đã bị xâm nhập từ trước.',
              highlights: [
                'Active Directory Security Assessment (ADSA): rà soát sâu cấu trúc AD/Entra ID để chặn đường leo thang đặc quyền.',
                'Compromise Assessment: săn tìm chủ động các dấu hiệu xâm nhập (IoC) đang ẩn mình trong mạng doanh nghiệp.',
                'Web App & Posture Assessment: đối chiếu cấu hình thực tế theo chuẩn NIST và khuyến nghị kiến trúc bảo mật.',
                'Chuyển tiếp trực tiếp sang đội Sophos Incident Response nếu phát hiện dấu hiệu tấn công đang hoạt động.'
              ],
              details: {
                overview:
                  'Security Assessments cung cấp bức tranh khách quan về mức độ trưởng thành bảo mật và các rủi ro tiềm tàng trong hệ thống hiện hữu. Đặc biệt, đánh giá Active Directory và Compromise Assessment thường là bước khởi đầu quan trọng trước các dự án chuyển đổi hạ tầng hoặc M&A.',
                capabilities: [
                  'Định lượng rủi ro sai cấu hình danh tính, chính sách nhóm (GPO) và tài khoản đặc quyền dư thừa.',
                  'Phát hiện dấu vết backdoor, tác vụ lập lịch bất thường hoặc kết nối ẩn chưa bị phần mềm diệt virus cũ phát hiện.',
                  'Cung cấp báo cáo tóm tắt cho Ban điều hành kèm danh sách hành động khắc phục cho kỹ sư hệ thống.'
                ],
                architectureRole:
                  'Bổ trợ cho Sophos ITDR, CISO Advantage và Managed Risk bằng đánh giá chuyên sâu có sự dẫn dắt của chuyên gia.',
                managementRelevance:
                  'Giúp đội IT nội bộ và đối tác xác định rõ các điểm cần gia cố trước khi mở rộng triển khai.',
                licensingOrScope:
                  'Thực hiện theo gói đánh giá đơn lẻ (ADSA, Compromise Assessment, Web App Assessment...) hoặc qua Security Services Retainer.'
              },
              relatedProductIds: ['sophos-itdr', 'sophos-ciso-advantage', 'sophos-mdr'],
              relatedFusionIds: ['srv-penetration-testing', 'ctrl-identity', 'secops-itdr']
            },
            {
              id: 'srv-red-team-exercises',
              kind: 'item',
              nature: 'service',
              enName: 'Red Team Exercises',
              viTitle: 'Diễn tập tấn công đối kháng',
              viBadge: 'Dịch vụ mô phỏng đối kháng',
              tierId: 'tier-services',
              groupId: 'group-advisory-services',
              tierOrder: 1,
              spanRows: 1,
              accentColor: '#1334E6',
              iconKey: 'xdr',
              managementModels: SOPHOS_ONLY_MODELS,
              officialRef: 'Sophos Red Team — Intel-Led & Full Spectrum Exercises',
              shortSummary:
                'Chiến dịch mô phỏng kẻ tấn công thực tế do Sophos Red Team thực hiện nhằm kiểm chứng năng lực phát hiện, ngăn chặn và phối hợp ứng phó của toàn hệ thống phòng thủ.',
              headline:
                'Kiểm chứng năng lực phát hiện của SOC và quy trình ứng phó trước các kịch bản tấn công lẩn tránh cao cấp.',
              highlights: [
                'Intel-Led Red Teaming: mô phỏng đúng chiến thuật, kỹ thuật và quy trình (TTPs) của nhóm tin tặc nhắm vào ngành nghề của tổ chức.',
                'Full Spectrum Red Teaming: sử dụng công cụ tùy biến khó bị nhận diện để kiểm tra độ nhạy của lớp phòng thủ.',
                'Triển khai linh hoạt theo kịch bản toàn diện (full-spectrum) hoặc giả định đã lọt qua vòng ngoài (assumed-breach).',
                'Huấn luyện đội ngũ phòng thủ nội bộ (Blue Team) trên chính các dấu vết IoC và chuỗi tấn công thực tế.'
              ],
              details: {
                overview:
                  'Khác với Penetration Testing vốn tập trung tìm thật nhiều lỗ hổng trong phạm vi định sẵn, Red Team Exercises tập trung vào mục tiêu xâm nhập bí mật để đo lường khả năng phát hiện và phản ứng của con người, công nghệ lẫn quy trình vận hành an ninh.',
                capabilities: [
                  'Kết hợp trực tiếp thông tin tình báo từ Sophos X-Ops (Adversary Tracking) vào kịch bản mô phỏng.',
                  'Đánh giá hiệu quả thực tế của EDR, XDR, NDR, ITDR và quy trình leo thang cảnh báo.',
                  'Tổ chức buổi đối chiếu (purple-team / debrief) giúp đội ngũ bảo vệ cải thiện quy tắc phát hiện ngay sau diễn tập.'
                ],
                architectureRole:
                  'Kiểm thử liên hoàn giữa Tầng 1 (Advisory), Tầng 2 (Controls + SecOps) và Tầng 3 (X-Ops Threat Intel).',
                managementRelevance:
                  'Phù hợp với tổ chức đã có nền tảng SOC/XDR/MDR muốn đo lường mức độ sẵn sàng thực chiến định kỳ.',
                licensingOrScope:
                  'Dịch vụ tư vấn chuyên biệt theo chiến dịch hoặc sử dụng qua Security Services Retainer.'
              },
              relatedProductIds: ['sophos-mdr', 'sophos-xdr', 'sophos-itdr'],
              relatedFusionIds: ['srv-penetration-testing', 'srv-incident-readiness', 'xops-adversary-tracking']
            },
            {
              id: 'srv-incident-readiness',
              kind: 'item',
              nature: 'service',
              enName: 'Incident Readiness',
              viTitle: 'Chuẩn bị sẵn sàng ứng phó sự cố',
              viBadge: 'Chuẩn bị trước sự cố',
              tierId: 'tier-services',
              groupId: 'group-advisory-services',
              tierOrder: 1,
              spanRows: 1,
              accentColor: '#1334E6',
              iconKey: 'dns',
              managementModels: PARTNER_SOPHOS_MODELS,
              officialRef: 'Sophos Incident Readiness & Security Services Retainer / IR Retainer',
              shortSummary:
                'Dịch vụ chuẩn bị chủ động trước sự cố giúp doanh nghiệp hoàn thiện quy trình ứng phó, rà soát độ chuẩn cấu hình quản trị, diễn tập kịch bản và thiết lập sẵn cơ chế kích hoạt DFIR.',
              headline:
                'Chuẩn bị sẵn con người, kịch bản và hợp đồng dự phòng để giảm thiểu thời gian hỗn loạn khi sự cố xảy ra.',
              highlights: [
                'Rà soát kế hoạch ứng phó sự cố (IR Playbooks), phân công vai trò và quy trình liên lạc khẩn cấp.',
                'Rà soát độ chuẩn cấu hình bảo mật trên Sophos Fusion, kiểm kê thiết bị và nhận bản tin mối đe dọa hằng tháng.',
                'Quét mẫu biên mạng hướng ra Internet (tối đa 50 IP/FQDN trong IR Retainer) để phát hiện sớm rủi ro lộ lọt.',
                'Cho phép kích hoạt đội ứng phó Sophos Incident Response nhanh chóng qua Security Services Retainer / IR Retainer.'
              ],
              details: {
                overview:
                  'Incident Readiness tập trung vào giai đoạn trước khi sự cố xảy ra (trái ngược với Incident Response là ứng phó khi đã có sự cố). Việc chuẩn hóa sẵn kế hoạch kỹ thuật và thủ tục hành chính giúp doanh nghiệp phản ứng có trật tự và rút ngắn thời gian gián đoạn hoạt động.',
                capabilities: [
                  'Cung cấp tài liệu hướng dẫn chuẩn bị ứng phó (Preparedness Guides) và rà soát lỗ hổng quy trình hiện hữu.',
                  'Đảm bảo sẵn sàng quyền truy cập log và công cụ điều tra để đội DFIR có thể bắt tay xử lý ngay lập tức.',
                  'Linh hoạt chuyển đổi phần dự phòng chưa sử dụng sang các dịch vụ tư vấn khác trong Security Services Retainer.'
                ],
                architectureRole:
                  'Cầu nối chuẩn bị giữa quản trị vận hành hằng ngày và ứng phó sự cố khẩn cấp (Incident Response).',
                managementRelevance:
                  'Giúp Ban lãnh đạo, IT và đối tác thống nhất kịch bản phối hợp trước khi khủng hoảng an ninh mạng xảy ra.',
                licensingOrScope:
                  'Cung cấp thông qua các gói Incident Readiness, IR Retainer và Security Services Retainer.'
              },
              relatedProductIds: ['sophos-mdr', 'sophos-edr', 'sophos-ciso-advantage'],
              relatedFusionIds: ['srv-incident-response', 'srv-security-assessments', 'srv-professional-services']
            }
          ]
        }
      ]
    },
    {
      id: 'tier-threat-prevention',
      kind: 'tier',
      nature: 'architecture',
      enName: 'THREAT PREVENTION AND CONTROLS',
      viTitle: 'Tầng 2: Ngăn chặn mối đe dọa, điểm kiểm soát & vận hành SOC',
      viBadge: 'Tầng kiến trúc #2',
      tierId: 'tier-threat-prevention',
      groupId: null,
      tierOrder: 2,
      layout: 'split-3',
      accentColor: '#5B16F5',
      iconKey: 'shield',
      managementModels: ALL_MODELS,
      officialRef: 'Sophos Controls, Integrations Marketplace (500+) & Security Operations',
      shortSummary:
        'Tầng thực thi phòng thủ trọng tâm của Sophos Fusion, kết hợp 6 nhóm điểm kiểm soát (Controls), 500+ tích hợp bên thứ ba và 6 năng lực vận hành SOC (Security Operations).',
      headline:
        'Ngăn chặn mối đe dọa ngay tại từng điểm kiểm soát và đồng bộ toàn bộ tín hiệu về nền tảng điều tra hợp nhất.',
      highlights: [
        'CONTROLS (6 điểm kiểm soát): Endpoint, Firewall, Identity, Email, Access và Cloud.',
        'INTEGRATIONS: 500+ bộ kết nối bên thứ ba hỗ trợ thu thập dữ liệu (Ingest) và thực thi phản ứng (Response).',
        'SECURITY OPERATIONS (6 năng lực): EDR, XDR, SIEM, ITDR, NDR và SOAR.',
        'Liên kết tự động giữa các lớp qua Security Heartbeat™ và Unified Context Lake.'
      ],
      details: {
        overview:
          'Tầng THREAT PREVENTION AND CONTROLS là nơi chính sách an ninh được thực thi trực tiếp trước ransomware, lừa đảo, xâm nhập mạng và chiếm đoạt danh tính, đồng thời cung cấp dữ liệu đầu vào liên tục cho đội ngũ SOC nội bộ hoặc Sophos MDR.',
        capabilities: [
          'Phòng ngừa theo thời gian thực tại thiết bị đầu cuối, biên mạng, email, danh tính, truy cập và cloud.',
          'Không khóa chặt nhà cung cấp nhờ hơn 500 tích hợp mở với hệ sinh thái hạ tầng sẵn có.',
          'Hợp nhất điều tra, lưu trữ log tuân thủ và tự động hóa phản ứng trên một giao diện.'
        ],
        architectureRole:
          'Lõi thực thi và giám sát kỹ thuật của Sophos Fusion, nằm giữa Tầng 1 (SERVICES) và Tầng 3–4 (THREAT INTELLIGENCE & UNIFIED CONTEXT LAKE).',
        managementRelevance:
          'Hỗ trợ cả 3 mô hình: tự quản trị bởi khách hàng, quản trị bởi đối tác hoặc giao cho chuyên gia Sophos MDR.',
        licensingOrScope:
          'Kết hợp giữa các sản phẩm thương mại độc lập, gói bổ sung (như Next-Gen SIEM) và năng lực kiến trúc tích hợp sẵn (như SOAR).'
      },
      relatedProductIds: ['sophos-endpoint', 'sophos-firewall', 'sophos-xdr', 'sophos-itdr'],
      relatedFusionIds: ['group-controls', 'group-integrations', 'group-secops', 'tier-threat-intel'],
      childIds: ['group-controls', 'group-integrations', 'group-secops'],
      groups: [
        {
          id: 'group-controls',
          kind: 'group',
          nature: 'category-group',
          enName: 'CONTROLS',
          viTitle: 'Hệ thống điểm kiểm soát phòng thủ đa lớp',
          viBadge: 'Nhóm điểm kiểm soát',
          tierId: 'tier-threat-prevention',
          groupId: null,
          tierOrder: 2,
          gridClass: 'sp-fusion-grid--2x3',
          accentColor: '#5B16F5',
          iconKey: 'endpoint',
          managementModels: ALL_MODELS,
          officialRef: 'Sophos Control Points — Endpoint, Firewall, Identity, Email, Access, Cloud',
          shortSummary:
            '6 miền kiểm soát bảo mật trực tiếp tại bề mặt tấn công phổ biến của doanh nghiệp: thiết bị đầu cuối, tường lửa, danh tính, email, quyền truy cập và đám mây.',
          headline:
            'Ngăn chặn mối đe dọa ngay tại lớp kiểm soát đầu tiên và tự động cô lập rủi ro qua Synchronized Security™.',
          highlights: [
            'Endpoint & Email: chống ransomware, mã độc fileless, phishing, BEC và lừa đảo mã QR (Quishing).',
            'Firewall & Access: kiểm tra TLS 1.3 tốc độ cao, SD-WAN, ZTNA và trình duyệt bảo mật Protected Browser.',
            'Identity & Cloud: củng cố cấu hình định danh AD/Entra ID và bảo vệ workload đa đám mây.',
            'Đồng bộ trạng thái Security Heartbeat™ để tự động hạn chế lây lan ngang trong mạng nội bộ.'
          ],
          details: {
            overview:
              'CONTROLS đại diện cho các điểm kiểm soát thực thi chính sách trên toàn bộ hạ tầng hiện đại. Doanh nghiệp có thể triển khai từng điểm kiểm soát theo ưu tiên hoặc kết hợp đồng bộ để kích hoạt cơ chế tự cô lập liên lớp.',
            capabilities: [
              'Ngăn chặn tự động trước khi mã độc kịp thực thi hoặc mã hóa dữ liệu.',
              'Gửi telemetry thời gian thực vào Unified Context Lake phục vụ EDR, XDR, SIEM và MDR.',
              'Phản hồi lệnh cô lập thiết bị, chặn IP hoặc thu hồi phiên truy cập từ SecOps và SOAR.'
            ],
            architectureRole:
              'Khối bên trái của Tầng 2, đóng vai trò vừa là lớp phòng ngừa vừa là cảm biến cung cấp ngữ cảnh.',
            managementRelevance:
              'Quản trị tập trung trên Sophos Fusion bởi IT nội bộ, đối tác MSP hoặc phối hợp cùng Sophos MDR.',
            licensingOrScope:
              'Gồm các sản phẩm độc lập (Endpoint, Firewall, Email, Workspace Protection, ITDR) và nhóm giải pháp bảo vệ cloud đa tầng.'
          },
          relatedProductIds: ['sophos-endpoint', 'sophos-firewall', 'sophos-email', 'sophos-workspace-protection'],
          relatedFusionIds: ['ctrl-endpoint', 'ctrl-firewall', 'ctrl-identity', 'ctrl-email', 'ctrl-access', 'ctrl-cloud'],
          childIds: ['ctrl-endpoint', 'ctrl-firewall', 'ctrl-identity', 'ctrl-email', 'ctrl-access', 'ctrl-cloud'],
          items: [
            {
              id: 'ctrl-endpoint',
              kind: 'item',
              nature: 'product',
              enName: 'Endpoint',
              viTitle: 'Bảo vệ thiết bị đầu cuối & máy chủ (Sophos Endpoint)',
              viBadge: 'Sản phẩm độc lập',
              tierId: 'tier-threat-prevention',
              groupId: 'group-controls',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'endpoint',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos Endpoint (Workstations, Servers & Mobile UEM/MTD)',
              shortSummary:
                'Giải pháp bảo vệ máy trạm Windows, macOS, Linux, máy chủ và thiết bị di động trước ransomware, mã độc fileless và kỹ thuật khai thác lỗ hổng bằng Deep Learning AI.',
              headline:
                'Ngăn chặn ransomware, tự động khôi phục tệp bị mã hóa (CryptoGuard) và nâng mức phòng thủ theo ngữ cảnh tấn công.',
              highlights: [
                'CryptoGuard phát hiện mã hóa trái phép theo thời gian thực và tự động khôi phục (rollback) tệp bị ảnh hưởng.',
                'Deep Learning AI, Exploit Prevention và WipeGuard chống mã độc mới và bảo vệ vùng khởi động.',
                'Adaptive Attack Protection tự động siết chặt phòng thủ khi phát hiện tấn công điều khiển trực tiếp (hands-on-keyboard).',
                'Truyền tín hiệu Security Heartbeat™ sang Firewall, Switch và ZTNA để cô lập thiết bị rủi ro.'
              ],
              details: {
                overview:
                  'Sophos Endpoint đóng vai trò điểm kiểm soát cốt lõi trên máy tính người dùng và máy chủ doanh nghiệp (cùng khả năng mở rộng bảo vệ di động qua Sophos Mobile). Sử dụng chung một agent gọn nhẹ, hệ thống vừa ngăn chặn tại chỗ vừa cho phép nâng cấp nhanh lên EDR, XDR hoặc MDR qua giấy phép.',
                capabilities: [
                  'Kiểm soát ứng dụng, thiết bị ngoại vi (USB) và lọc web độc hại ngay tại máy trạm.',
                  'Account Health Check rà soát cấu hình sai lệch hoặc tính năng bảo vệ bị vô hiệu hóa.',
                  'Hỗ trợ đa nền tảng từ văn phòng, làm việc từ xa đến máy chủ vật lý và ảo hóa.'
                ],
                architectureRole:
                  'Điểm kiểm soát đầu cuối trung tâm trong CONTROLS, tạo tín hiệu Security Heartbeat™ và cung cấp dữ liệu tiến trình cho EDR/XDR.',
                managementRelevance:
                  'Quản trị tập trung từ đám mây Sophos Fusion; có thể tự vận hành hoặc ủy quyền giám sát cho đối tác/Sophos MDR.',
                licensingOrScope:
                  'Gói độc lập theo User và Server (1–3 năm hoặc MSP Flex hằng tháng), gồm tùy chọn Sophos Endpoint 100 và Bundle cùng Workspace Protection.'
              },
              relatedProductIds: ['sophos-endpoint', 'sophos-mobile', 'sophos-edr'],
              relatedFusionIds: ['secops-edr', 'aiae-adaptive-attack-protection', 'aiae-threat-protection']
            },
            {
              id: 'ctrl-firewall',
              kind: 'item',
              nature: 'product',
              enName: 'Firewall',
              viTitle: 'Tường lửa thế hệ mới (Sophos Firewall)',
              viBadge: 'Phần cứng / Máy ảo + Thuê bao',
              tierId: 'tier-threat-prevention',
              groupId: 'group-controls',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'firewall',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos Firewall (XGS Series Hardware, Virtual & Cloud)',
              shortSummary:
                'Tường lửa thế hệ mới với kiến trúc Dual-Processor Xstream giúp tăng tốc kiểm tra lưu lượng mã hóa TLS 1.3, tích hợp SD-WAN, IPS, WAF và tự động cô lập mối đe dọa qua Security Heartbeat™.',
              headline:
                'Bảo vệ biên mạng, liên kết chi nhánh SD-WAN và tự động chặn lây lan ngang trong mạng nội bộ (lateral movement).',
              highlights: [
                'Bộ xử lý chuyên dụng Xstream Flow Processor tăng tốc DPI và kiểm tra TLS 1.3 mà không nghẽn băng thông.',
                'Synchronized Security™ tự động cô lập phân vùng mạng khi nhận tín hiệu Security Heartbeat™ Đỏ từ Endpoint.',
                'Active Threat Response tự động chặn IP/tên miền độc hại từ tình báo Sophos X-Ops và đội ngũ MDR.',
                'Tích hợp Zero-Touch SD-WAN đa đường truyền, IPS, tường lửa ứng dụng web (WAF) và đối chiếu chuẩn CIS.'
              ],
              details: {
                overview:
                  'Sophos Firewall (dòng phần cứng XGS Series, máy ảo VMware/Hyper-V/KVM và bản triển khai trên AWS, Azure, GCP) giữ vai trò tường lửa biên mạng và kết nối đa chi nhánh. Thiết bị phối hợp trực tiếp với Sophos Switch và Wireless để mở rộng khả năng kiểm soát xuống tận tầng truy cập LAN.',
                capabilities: [
                  'Synchronized Application Control nhận diện ứng dụng chưa phân loại dựa trên ngữ cảnh từ Endpoint.',
                  'Hỗ trợ cấu hình dự phòng cao (HA) và quản trị tập trung hàng loạt chi nhánh trên Sophos Fusion.',
                  'Đẩy log mạng chi tiết vào Unified Context Lake phục vụ tương quan XDR, MDR và Next-Gen SIEM.'
                ],
                architectureRole:
                  'Điểm kiểm soát biên mạng và phân đoạn nội bộ trong CONTROLS, nhận lệnh chặn chủ động từ XDR/MDR/X-Ops.',
                managementRelevance:
                  'Phù hợp cho IT nội bộ, đối tác MSP quản lý đa chi nhánh hoặc tích hợp nguồn log cho Sophos MDR.',
                licensingOrScope:
                  'Phần cứng XGS Series hoặc máy ảo/cloud + Base License và các gói thuê bao Standard Protection, Xstream Protection, Xstream Protection Plus (1–3 năm).'
              },
              relatedProductIds: ['sophos-firewall', 'sophos-switch', 'sophos-wireless'],
              relatedFusionIds: ['secops-ndr', 'secops-soar', 'ctrl-access']
            },
            {
              id: 'ctrl-identity',
              kind: 'item',
              nature: 'category-group',
              enName: 'Identity',
              viTitle: 'Kiểm soát danh tính & củng cố cấu hình định danh',
              viBadge: 'Lớp kiểm soát danh tính',
              tierId: 'tier-threat-prevention',
              groupId: 'group-controls',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'itdr',
              managementModels: ALL_MODELS,
              officialRef: 'Kiểm soát cấu hình AD / Microsoft Entra ID, ngữ cảnh danh tính ZTNA & Sophos Fusion RBAC/MFA (vận hành cùng Sophos ITDR)',
              shortSummary:
                'Lớp kiểm soát phòng ngừa cho hệ thống định danh trên Microsoft Entra ID và Active Directory, kết hợp ngữ cảnh danh tính cho ZTNA và phân quyền RBAC/MFA để hạn chế lạm dụng đặc quyền.',
              headline:
                'Gia cố cấu hình định danh và xác thực ngữ cảnh người dùng trước khi kẻ tấn công lợi dụng thông tin đăng nhập.',
              highlights: [
                'Củng cố cấu hình phòng ngừa trên Microsoft Entra ID và Active Directory tại chỗ, giảm tài khoản đặc quyền dư thừa.',
                'Cung cấp ngữ cảnh danh tính người dùng và thiết bị cho chính sách truy cập Zero Trust (ZTNA).',
                'Kiểm soát quyền truy cập quản trị hệ thống bảo mật qua phân quyền RBAC và xác thực MFA trên Sophos Fusion.',
                'Phối hợp chặt chẽ cùng Sophos ITDR (thuộc lớp Security Operations) để vừa gia cố vừa giám sát mối đe dọa liên tục.'
              ],
              details: {
                overview:
                  'Trên sơ đồ Sophos Fusion, Identity nằm ở nhóm CONTROLS để nhấn mạnh vai trò kiểm soát phòng ngừa: làm sạch sai lệch cấu hình AD/Entra ID, siết quyền truy cập quản trị và gắn định danh làm điều kiện cấp quyền. Năng lực phát hiện và ứng phó mối đe dọa danh tính liên tục được đảm nhiệm trực tiếp bởi Sophos ITDR ở cột Security Operations.',
                capabilities: [
                  'Rà soát cấu hình tài khoản người dùng lẫn tài khoản hệ thống (Non-Human Identities: service principal, khóa API) để loại bỏ lỗ hổng đặc quyền.',
                  'Liên kết trạng thái rủi ro tài khoản với chính sách cấp quyền ứng dụng và khóa phiên truy cập bất thường.',
                  'Chuẩn hóa ngữ cảnh người dùng đồng bộ cho các quy tắc phát hiện trên Unified Context Lake.'
                ],
                architectureRole:
                  'Điểm kiểm soát danh tính phòng ngừa trong CONTROLS, liên kết trực tiếp với ITDR ở SECURITY OPERATIONS và Access.',
                managementRelevance:
                  'Giúp đội IT, đối tác và SOC cùng quản lý nhất quán ranh giới danh tính — mục tiêu hàng đầu của các cuộc tấn công ransomware.',
                licensingOrScope:
                  'Năng lực kiểm soát định danh được triển khai thông qua tích hợp Sophos ITDR, Sophos ZTNA/Workspace Protection và cơ chế RBAC/MFA sẵn có trong Sophos Fusion.'
              },
              relatedProductIds: ['sophos-itdr', 'sophos-workspace-protection', 'sophos-mdr'],
              relatedFusionIds: ['secops-itdr', 'ctrl-access', 'srv-security-assessments']
            },
            {
              id: 'ctrl-email',
              kind: 'item',
              nature: 'product',
              enName: 'Email',
              viTitle: 'Bảo mật email đám mây (Sophos Email)',
              viBadge: 'Sản phẩm độc lập',
              tierId: 'tier-threat-prevention',
              groupId: 'group-controls',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'email',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos Email / Sophos Email Plus',
              shortSummary:
                'Giải pháp bảo vệ email cloud-native cho Microsoft 365, Google Workspace và email tại chỗ, sử dụng AI đa lớp chặn phishing, giả mạo BEC, lừa đảo mã QR (Quishing) và tự động thu hồi email độc hại.',
              headline:
                'Bảo vệ hộp thư doanh nghiệp trước chiến dịch lừa đảo tài chính, tệp đính kèm độc hại và rủi ro rò rỉ dữ liệu.',
              highlights: [
                'AI phân tích ngữ nghĩa và văn phong phát hiện email giả mạo lãnh đạo/đối tác (BEC) ngay cả khi không chứa liên kết độc hại.',
                'Time-of-Click URL Protection kiểm tra lại liên kết lúc người dùng nhấp chuột và phát hiện lừa đảo ẩn trong mã QR.',
                'Post-delivery Auto-remediation tự động rà soát và gỡ bỏ email độc hại đã lọt vào hộp thư khi có dữ liệu tình báo mới.',
                'Hỗ trợ triển khai qua Gateway MX hoặc chế độ API nhanh chóng song song với bộ lọc sẵn có, kèm DLP và mã hóa.'
              ],
              details: {
                overview:
                  'Sophos Email bảo vệ kênh giao tiếp có tần suất tấn công cao nhất của doanh nghiệp. Bên cạnh Sandbox phân tích tệp đính kèm chứa mã độc zero-day (chưa có mẫu nhận diện) và xác thực DMARC/SPF/DKIM, gói Sophos Email Plus bổ sung DMARC Manager, lưu giữ & cách ly (quarantine) 90 ngày, Message Replay và các cơ chế chống giả mạo nâng cao.',
                capabilities: [
                  'Phát hiện tài khoản hộp thư Microsoft 365 / Google Workspace có dấu hiệu bị chiếm đoạt gửi email hàng loạt.',
                  'Áp dụng quy tắc DLP và mã hóa tự động đối với email chứa dữ liệu tài chính, hợp đồng nhạy cảm.',
                  'Chia sẻ chỉ báo chiến dịch phishing sang Protected Browser và ITDR để bảo vệ liên hoàn.'
                ],
                architectureRole:
                  'Điểm kiểm soát kênh email trong CONTROLS, cung cấp chỉ báo tấn công đầu vào cho Unified Context Lake và XDR/MDR.',
                managementRelevance:
                  'Quản trị SaaS tập trung trên Sophos Fusion với tùy chọn triển khai API trong vài phút.',
                licensingOrScope:
                  'Cấp phép độc lập theo Mailbox / User (không tính phí alias/DL; thuê bao 1–3 năm hoặc MSP Flex hằng tháng) với Sophos Email và Sophos Email Plus.'
              },
              relatedProductIds: ['sophos-email', 'sophos-workspace-protection'],
              relatedFusionIds: ['ctrl-access', 'ctrl-identity', 'xops-malware-analysis']
            },
            {
              id: 'ctrl-access',
              kind: 'item',
              nature: 'category-group',
              enName: 'Access',
              viTitle: 'Kiểm soát truy cập Zero Trust & không gian làm việc an toàn',
              viBadge: 'Workspace Protection & ZTNA',
              tierId: 'tier-threat-prevention',
              groupId: 'group-controls',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'workspace-protection',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos Workspace Protection (Sophos ZTNA + Sophos Protected Browser công nghệ Island, DNS Protection & EMS) cùng phân quyền truy cập Fusion',
              shortSummary:
                'Kiểm soát quyền truy cập theo nguyên tắc Zero Trust (ZTNA) thay thế VPN truyền thống, kết hợp trình duyệt doanh nghiệp Sophos Protected Browser và lọc DNS để bảo vệ nhân sự làm việc linh hoạt.',
              headline:
                'Giải pháp thay thế SASE gọn nhẹ — cấp quyền truy cập đúng ứng dụng theo danh tính, trạng thái thiết bị và ranh giới trình duyệt.',
              highlights: [
                'Sophos ZTNA cấp quyền truy cập từng ứng dụng web, SSH hoặc RDP nội bộ theo danh tính và trạng thái bảo mật thiết bị (Device Health) mà không mở cổng ra Internet.',
                'Sophos Protected Browser (công nghệ Island) kiểm soát sao chép/dán, tải tệp, in ấn, chụp màn hình và đóng watermark ngay trên trình duyệt.',
                'Hỗ trợ hiển thị và quản trị chính sách cho hơn 30.000 ứng dụng SaaS, kiểm soát Shadow IT và BYOD không cần VPN.',
                'Tích hợp Sophos DNS Protection for Endpoints và Email Monitoring System cho nhân sự ngoài văn phòng.'
              ],
              details: {
                overview:
                  'Trên sơ đồ Sophos Fusion, Access được hiện thực hóa chủ yếu qua bộ giải pháp Sophos Workspace Protection (kết hợp ZTNA, Protected Browser, DNS Protection và EMS) cùng cơ chế kiểm soát truy cập hạ tầng (như xác thực cổng mạng 802.1X trên Switch/Wireless và RBAC/MFA của Fusion). Cách tiếp cận này giúp bảo vệ cả nhân sự từ xa lẫn nhà thầu bên ngoài mà không phải định tuyến vòng qua hạ tầng SASE nặng nề.',
                capabilities: [
                  'Ẩn hoàn toàn ứng dụng nội bộ khỏi bề mặt quét công khai trên Internet.',
                  'Tự động từ chối hoặc giới hạn truy cập khi Sophos Endpoint hoặc Mobile báo thiết bị không đạt chuẩn tuân thủ.',
                  'Phối hợp với Sophos AI Defense để kiểm soát dữ liệu dán vào các công cụ GenAI trên trình duyệt.'
                ],
                architectureRole:
                  'Điểm kiểm soát kết nối và không gian làm việc trong CONTROLS, liên kết trực tiếp với Identity, Endpoint và Switch/Wireless.',
                managementRelevance:
                  'Triển khai gọn nhẹ cho mô hình làm việc từ xa / hybrid, BYOD và nhà thầu dưới sự quản trị của IT nội bộ hoặc đối tác.',
                licensingOrScope:
                  'Cung cấp chủ yếu qua gói độc lập Sophos Workspace Protection (hoặc Bundle Endpoint Plus Workspace Protection) theo User (1–3 năm hoặc MSP Flex).'
              },
              relatedProductIds: ['sophos-workspace-protection', 'sophos-switch', 'sophos-wireless', 'sophos-mobile'],
              relatedFusionIds: ['ctrl-identity', 'ctrl-endpoint', 'aiae-threat-protection']
            },
            {
              id: 'ctrl-cloud',
              kind: 'item',
              nature: 'category-group',
              enName: 'Cloud',
              viTitle: 'Bảo vệ hạ tầng & workload đa đám mây',
              viBadge: 'Bảo vệ đa đám mây',
              tierId: 'tier-threat-prevention',
              groupId: 'group-controls',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'cloud',
              managementModels: ALL_MODELS,
              officialRef: 'Bảo vệ workload/container Linux & Windows trên AWS, Azure, GCP, OCI; hiển thị cấu hình/IAM đám mây & telemetry XDR/MDR',
              shortSummary:
                'Năng lực bảo vệ môi trường đa đám mây (AWS, Microsoft Azure, Google Cloud, Oracle Cloud) từ máy chủ cloud, container/Kubernetes đến kiểm soát cấu hình IAM và phân tích tương quan log trong XDR/MDR.',
              headline:
                'Bảo vệ runtime cho máy chủ và container đám mây, phát hiện sai cấu hình IAM và hợp nhất cảnh báo cloud vào SOC.',
              highlights: [
                'Bảo vệ máy chủ cloud (Windows/Linux) và container/Kubernetes theo thời gian thực trước khai thác kernel, thoát container và leo thang đặc quyền.',
                'Giám sát tầng quản trị Cloud (Control Plane), cấu hình sai lệch và rủi ro quyền IAM trên AWS, Azure, GCP và OCI.',
                'Hỗ trợ triển khai Sophos Firewall phiên bản đám mây và cảm biến NDR ảo hóa trên hạ tầng cloud.',
                'Đưa trực tiếp log và sự kiện Cloud vào Unified Context Lake để tương quan xuyên suốt với Endpoint và Identity.'
              ],
              details: {
                overview:
                  'Cloud trên sơ đồ Sophos Fusion là nhóm năng lực bảo vệ đa lớp cho hạ tầng đám mây (không phải một gói SKU đơn lẻ mang tên "Sophos Cloud"). Sophos kết hợp bảo vệ runtime trên máy chủ/container, công cụ hiển thị cấu hình và danh tính đám mây cùng các bộ kết nối cloud trong Unified Context Lake để phát hiện sớm hành vi chiếm quyền tài khoản đám mây hoặc tấn công vào workload.',
                capabilities: [
                  'Ngăn chặn mã độc, đào tiền ảo trái phép và leo thang đặc quyền trên máy ảo cloud và cụm container.',
                  'Thu thập audit logs từ AWS CloudTrail, Azure Activity, GCP và OCI qua các bộ tích hợp chuẩn hóa.',
                  'Đối chiếu bất thường trên cloud với danh tính Entra ID/Okta và thiết bị quản trị trong cùng hồ sơ sự cố XDR/MDR.'
                ],
                architectureRole:
                  'Điểm kiểm soát môi trường đám mây trong CONTROLS, kết nối song hành cùng Integrations (500+) và XDR/MDR.',
                managementRelevance:
                  'Giúp đội ngũ hạ tầng cloud, IT và SOC theo dõi môi trường đa đám mây trên một nền tảng thay vì tách rời khỏi hệ thống nội bộ.',
                licensingOrScope:
                  'Triển khai tổng hợp qua bảo vệ máy chủ/workload cloud (Endpoint/EDR/XDR/MDR Server), tường lửa/NDR bản cloud và bộ kết nối cloud trong hệ sinh thái XDR/MDR/SIEM.'
              },
              relatedProductIds: ['sophos-xdr', 'sophos-mdr', 'sophos-firewall', 'sophos-ndr'],
              relatedFusionIds: ['int-third-party', 'secops-xdr', 'tier-unified-context-lake']
            }
          ]
        },
        {
          id: 'group-integrations',
          kind: 'group',
          nature: 'category-group',
          enName: 'INTEGRATIONS',
          viTitle: 'Hệ sinh thái kết nối mở & tương tác đa hãng',
          viBadge: 'Nhóm tích hợp mở',
          tierId: 'tier-threat-prevention',
          groupId: null,
          tierOrder: 2,
          gridClass: 'sp-fusion-grid--1x1',
          accentColor: '#5B16F5',
          iconKey: 'xdr',
          managementModels: ALL_MODELS,
          officialRef: 'Sophos Fusion Integrations Marketplace (500+ Connectors & Open APIs)',
          shortSummary:
            'Lớp kết nối mở trung tâm giúp Sophos Fusion thu thập dữ liệu và thực thi phản ứng trên hơn 500 giải pháp công nghệ bên thứ ba mà không khóa chặt hạ tầng.',
          headline:
            'Tận dụng tối đa khoản đầu tư bảo mật sẵn có của doanh nghiệp thông qua cơ chế thu thập dữ liệu và phản ứng đa hãng.',
          highlights: [
            '500+ bộ kết nối dựng sẵn và API mở cho tường lửa, endpoint, cloud, identity, email và công cụ IT.',
            'Hỗ trợ hai chiều: thu thập log (Data Ingest) và thực thi hành động ngăn chặn (Response Actions).',
            'Chuẩn hóa sự kiện đa nguồn trực tiếp vào Unified Context Lake.'
          ],
          details: {
            overview:
              'Nhóm INTEGRATIONS nằm ở trung tâm Tầng 2, làm cầu nối giữa các điểm kiểm soát của Sophos lẫn bên thứ ba với hệ thống vận hành SOC. Nhờ đó, doanh nghiệp không bắt buộc phải thay thế toàn bộ thiết bị hiện hữu mới có thể sử dụng XDR, MDR hoặc Next-Gen SIEM.',
            capabilities: [
              'Kết nối nhanh qua API/Connector với Microsoft, CrowdStrike, Palo Alto, Fortinet, Okta, AWS, Azure, Google Cloud...',
              'Chuẩn hóa định dạng log tự động giảm tải viết parser thủ công cho đội ngũ vận hành.',
              'Cho phép kích hoạt hành động phản ứng từ một màn hình quản trị sang công cụ bên thứ ba.'
            ],
            architectureRole:
              'Cột trung tâm của Tầng 2, nạp dữ liệu đa hãng vào Unified Context Lake và tiếp nhận lệnh phản ứng từ SecOps/SOAR.',
            managementRelevance:
              'Giá trị lớn cho tổ chức vận hành hạ tầng hỗn hợp (multi-vendor) và các đối tác/MDR quản lý nhiều môi trường khác nhau.',
            licensingOrScope:
              'Các bộ tích hợp nằm trong hệ sinh thái Sophos XDR, Sophos MDR và Sophos Next-Gen SIEM.'
          },
          relatedProductIds: ['sophos-xdr', 'sophos-mdr', 'sophos-next-gen-siem'],
          relatedFusionIds: ['int-third-party', 'tier-unified-context-lake', 'secops-soar'],
          childIds: ['int-third-party'],
          items: [
            {
              id: 'int-third-party',
              kind: 'item',
              nature: 'capability',
              enName: '500+ Third Party Integrations',
              viTitle: 'Hơn 500 tích hợp công nghệ bên thứ ba',
              viBadge: 'Tích hợp hệ sinh thái mở',
              tierId: 'tier-threat-prevention',
              groupId: 'group-integrations',
              tierOrder: 2,
              spanRows: 2,
              accentColor: '#5B16F5',
              iconKey: 'xdr',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos Fusion Integrations Marketplace — Data Ingest & Response Actions (500+ Integrations)',
              shortSummary:
                'Hơn 500 bộ tích hợp dựng sẵn và API mở cho phép thu thập telemetry đa hãng (Data Ingest) vào Unified Context Lake và kích hoạt hành động ứng phó trực tiếp (Response Actions) trên công cụ bên thứ ba.',
              headline:
                'Kết nối hai chiều với hơn 500 nền tảng bảo mật và CNTT phổ biến — không ép buộc thay thế hạ tầng sẵn có.',
              highlights: [
                'Chế độ Data Ingest: tiếp nhận và chuẩn hóa log từ tường lửa, endpoint, đám mây, email và danh tính đa hãng.',
                'Chế độ Response Actions: hỗ trợ chặn IP, khóa tài khoản hoặc cô lập thiết bị trên chính công cụ bên thứ ba.',
                'Tương thích sẵn với các hệ sinh thái phổ biến như Microsoft, Palo Alto, Fortinet, Okta, CrowdStrike, AWS, Azure, GCP.',
                'Loại bỏ điểm mù dữ liệu rời rạc khi doanh nghiệp sử dụng nhiều nhà cung cấp bảo mật song song.'
              ],
              details: {
                overview:
                  '500+ Third Party Integrations biến Sophos Fusion thành một hệ thống phòng thủ mở thực thụ. Thay vì chỉ đọc được tín hiệu nội bộ Sophos, nền tảng thu thập và đối chiếu sự kiện từ hơn 500 nguồn công nghệ khác nhau trong cùng một kho dữ liệu Unified Context Lake, giúp đội SOC nội bộ và chuyên gia MDR nhìn thấy toàn bộ chuỗi tấn công.',
                capabilities: [
                  'Thu thập telemetry từ thiết bị mạng, nền tảng cloud công cộng, nhà cung cấp định danh (IdP) và ứng dụng SaaS.',
                  'Giảm chi phí chuyển đổi hạ tầng khi vẫn bảo vệ được các khoản đầu tư thiết bị hiện hữu của doanh nghiệp.',
                  'Mở rộng khả năng tự động hóa phản ứng liên nền tảng cho XDR SOAR Playbooks và đội ngũ MDR.'
                ],
                architectureRole:
                  'Mạch dẫn dữ liệu và hành động phản hồi ở trung tâm Tầng 2, liên kết CONTROLS bên ngoài với SECURITY OPERATIONS và Unified Context Lake.',
                managementRelevance:
                  'Hữu ích cho cả khách hàng tự vận hành XDR/SIEM, đối tác triển khai hạ tầng đa hãng lẫn dịch vụ Sophos MDR.',
                licensingOrScope:
                  'Tích hợp sẵn trong phạm vi sử dụng của Sophos XDR, Sophos MDR / MDR Plus và Sophos Next-Gen SIEM (không tách thành SKU tích hợp riêng lẻ).'
              },
              relatedProductIds: ['sophos-xdr', 'sophos-mdr', 'sophos-next-gen-siem'],
              relatedFusionIds: ['tier-unified-context-lake', 'secops-xdr', 'secops-soar', 'ctrl-cloud']
            }
          ]
        },
        {
          id: 'group-secops',
          kind: 'group',
          nature: 'category-group',
          enName: 'SECURITY OPERATIONS',
          viTitle: 'Vận hành an ninh mạng & phản ứng sự cố hợp nhất (SecOps)',
          viBadge: 'Nhóm vận hành SOC',
          tierId: 'tier-threat-prevention',
          groupId: null,
          tierOrder: 2,
          gridClass: 'sp-fusion-grid--2x3',
          accentColor: '#5B16F5',
          iconKey: 'next-gen-siem',
          managementModels: ALL_MODELS,
          officialRef: 'Sophos Security Operations — EDR, XDR, Next-Gen SIEM, ITDR, NDR & năng lực SOAR tích hợp',
          shortSummary:
            'Tập hợp 6 năng lực vận hành SOC cốt lõi giúp phát hiện, điều tra đa miền, lưu trữ log dài hạn, bảo vệ danh tính, giám sát mạng nội bộ và tự động hóa kịch bản phản ứng.',
          headline:
            'Hợp nhất toàn bộ công cụ vận hành SOC trên Unified Context Lake để giảm nhiễu cảnh báo và rút ngắn thời gian xử lý.',
          highlights: [
            'EDR & XDR: điều tra nguyên nhân gốc rễ trên máy trạm và tương quan vụ việc đa miền với công nghệ Secureworks Taegis™.',
            'SIEM & NDR: lưu trữ log tuân thủ 13 tháng (mở rộng 3–10 năm) và giám sát thụ động lưu lượng nội bộ (East–West).',
            'ITDR & SOAR: 160+ tiêu chí kiểm tra định danh mỗi 2 giờ và tự động hóa playbook phản ứng tích hợp sẵn trong XDR.',
            'Phục vụ trực tiếp cả đội ngũ SOC nội bộ (Managed by Customers) lẫn chuyên gia Sophos MDR.'
          ],
          details: {
            overview:
              'SECURITY OPERATIONS quy tụ các công cụ phân tích, săn tìm mối đe dọa và phản ứng sự cố của Sophos Fusion. Mọi thành phần đều đọc và làm giàu dữ liệu chung trên Unified Context Lake, hạn chế việc nhân sự SOC phải chuyển đổi qua lại giữa nhiều màn hình rời rạc.',
            capabilities: [
              'Phát hiện tấn công fileless, lạm dụng công cụ hệ thống (Living-off-the-Land), lây lan ngang và đánh cắp tài khoản.',
              'Tích hợp trợ lý AI điều tra ngôn ngữ tự nhiên và tự động gom nhóm cảnh báo thành vụ việc liên kết.',
              'Thực thi playbook cô lập thiết bị, khóa phiên đăng nhập hoặc chặn IP từ một giao diện.'
            ],
            architectureRole:
              'Khối bên phải của Tầng 2, tiếp nhận tín hiệu từ CONTROLS + INTEGRATIONS và khai thác dữ liệu lịch sử/trí tuệ từ Tầng 3–4.',
            managementRelevance:
              'Cho phép doanh nghiệp tự vận hành SOC hiệu quả hoặc kết hợp cùng chuyên gia Sophos MDR 24/7.',
            licensingOrScope:
              'Gồm các sản phẩm độc lập (EDR, XDR, ITDR, NDR), gói mở rộng trên XDR/MDR (Next-Gen SIEM) và năng lực điều phối SOAR tích hợp sẵn.'
          },
          relatedProductIds: ['sophos-edr', 'sophos-xdr', 'sophos-next-gen-siem', 'sophos-itdr', 'sophos-ndr'],
          relatedFusionIds: ['secops-edr', 'secops-xdr', 'secops-siem', 'secops-itdr', 'secops-ndr', 'secops-soar'],
          childIds: ['secops-edr', 'secops-xdr', 'secops-siem', 'secops-itdr', 'secops-ndr', 'secops-soar'],
          items: [
            {
              id: 'secops-edr',
              kind: 'item',
              nature: 'product',
              enName: 'EDR',
              viTitle: 'Phát hiện & phản ứng trên thiết bị đầu cuối (Sophos EDR)',
              viBadge: 'Sản phẩm độc lập',
              tierId: 'tier-threat-prevention',
              groupId: 'group-secops',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'edr',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos EDR (Workstations & Servers)',
              shortSummary:
                'Công cụ điều tra chuyên sâu và săn tìm mối đe dọa trên máy trạm/máy chủ, cung cấp sơ đồ nguyên nhân gốc rễ (RCA), truy vấn Live Discover/Response và Sophos AI Core trên cùng agent với Endpoint.',
              headline:
                'Giúp đội ngũ IT/Security nội bộ truy vết tận gốc diễn biến tấn công và xử lý thiết bị từ xa.',
              highlights: [
                'Root Cause Analysis (RCA) trực quan hóa toàn bộ cây tiến trình, tệp, registry và kết nối mạng của sự cố.',
                'Live Discover (SQL/OSQuery) truy vấn trạng thái bảo mật và phần mềm trên toàn bộ máy trạm/máy chủ.',
                'Live Response mở phiên dòng lệnh từ xa (CLI) an toàn để khắc phục sự cố mà không cần VPN.',
                'Sophos AI Core hỗ trợ tóm tắt sự kiện (AI Case Summary), phân tích lệnh và truy vấn bằng ngôn ngữ tự nhiên; nâng cấp từ Endpoint không cần cài lại agent.'
              ],
              details: {
                overview:
                  'Sophos EDR là bước nâng cấp tự nhiên từ Sophos Endpoint dành cho các tổ chức muốn chủ động điều tra sâu thay vì chỉ dừng ở bước chặn mã độc. Sản phẩm giúp phát hiện hành vi lạm dụng công cụ quản trị hợp pháp (PowerShell, WMI, PsExec) và kiểm tra dấu vết trên toàn hệ thống.',
                capabilities: [
                  'Phát hiện các kỹ thuật tấn công né tránh chữ ký và lạm dụng công cụ hệ thống (Living-off-the-Land).',
                  'Kiểm tra nhanh toàn bộ hệ thống máy trạm/máy chủ xem có thiết bị nào khác từng chạy lệnh hoặc chạm tới tệp đáng ngờ tương tự.',
                  'Làm nền tảng sẵn sàng để mở rộng lên Sophos AI Defense, Sophos XDR hoặc chuyển sang Sophos MDR.'
                ],
                architectureRole:
                  'Lớp điều tra đầu cuối trong SECURITY OPERATIONS, nối trực tiếp từ Sophos Endpoint và nạp dữ liệu cho XDR/MDR.',
                managementRelevance:
                  'Công cụ cốt lõi cho chuyên viên IT/Security nội bộ trong mô hình tự vận hành hoặc phối hợp với đối tác.',
                licensingOrScope:
                  'Cấp phép độc lập theo User và Server (đã gồm sẵn Sophos Endpoint; thuê bao 1–3 năm hoặc MSP Flex hằng tháng).'
              },
              relatedProductIds: ['sophos-edr', 'sophos-endpoint', 'sophos-xdr'],
              includedFusionIds: ['ctrl-endpoint'],
              relatedFusionIds: ['ctrl-endpoint', 'secops-xdr', 'aiae-critical-attack-warning']
            },
            {
              id: 'secops-xdr',
              kind: 'item',
              nature: 'product',
              enName: 'XDR',
              viTitle: 'Phát hiện & phản ứng mở rộng đa miền (Sophos XDR)',
              viBadge: 'Sản phẩm độc lập',
              tierId: 'tier-threat-prevention',
              groupId: 'group-secops',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'xdr',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos XDR (Powered by Secureworks Taegis™)',
              shortSummary:
                'Nền tảng XDR hợp nhất công nghệ Sophos và Secureworks Taegis™, tự động tương quan dữ liệu từ Endpoint, Network, Cloud, Email, Identity và 500+ tích hợp trên Unified Context Lake.',
              headline:
                'Hợp nhất cảnh báo rời rạc thành vụ việc có ngữ cảnh đầy đủ, giảm quá tải cảnh báo (Alert Fatigue) cho đội ngũ SOC.',
              highlights: [
                'Kết hợp công nghệ phân tích Secureworks Taegis™ để gom nhóm cảnh báo đa miền thành hồ sơ vụ việc ưu tiên (Case Correlation).',
                'Khai thác trực tiếp dữ liệu từ sản phẩm Sophos cùng hơn 500 tích hợp bên thứ ba trên Unified Context Lake.',
                'Tích hợp sẵn kịch bản phản ứng tự động (SOAR Playbooks) và Sophos AI Assistant hỗ trợ phân tích bảo mật, điều tra bằng ngôn ngữ tự nhiên.',
                'Là gói nền tảng bắt buộc để mở rộng lên Sophos Next-Gen SIEM hoặc kết hợp bổ sung AI Defense và NDR.'
              ],
              details: {
                overview:
                  'Sophos XDR cung cấp không gian điều tra thống nhất (Threat Analysis Center) cho đội ngũ SOC nội bộ và MSSP. Thay vì xử lý từng cảnh báo đơn lẻ ở từng sản phẩm, hệ thống liên kết xâu chuỗi từ email lừa đảo đến bất thường đăng nhập, kết nối tường lửa và tiến trình trên máy chủ.',
                capabilities: [
                  'Tương quan thời gian thực trên toàn bộ chuỗi tấn công đa lớp (Email → Endpoint → Identity → Firewall → Cloud).',
                  'Kích hoạt phản ứng đồng thời từ một giao diện: cô lập máy trạm, khóa tài khoản AD/Entra ID, chặn IP tường lửa.',
                  'Bao gồm sẵn năng lực Endpoint + EDR cho phần hạ tầng Sophos được cấp phép.'
                ],
                architectureRole:
                  'Trung tâm tương quan và điều tra đa miền trong SECURITY OPERATIONS, vận hành trực tiếp trên Unified Context Lake.',
                managementRelevance:
                  'Lựa chọn trọng tâm cho tổ chức Mid-Market, Enterprise hoặc đối tác MSSP vận hành trung tâm điều hành an ninh.',
                licensingOrScope:
                  'Cấp phép độc lập theo User và Server (đã gồm Endpoint + EDR và 500+ tích hợp; thuê bao 1–3 năm hoặc MSP Flex hằng tháng).'
              },
              relatedProductIds: ['sophos-xdr', 'sophos-next-gen-siem', 'sophos-ndr', 'sophos-edr'],
              includedFusionIds: ['ctrl-endpoint', 'secops-edr', 'secops-soar', 'int-third-party', 'tier-unified-context-lake'],
              relatedFusionIds: ['secops-soar', 'secops-siem', 'int-third-party', 'tier-unified-context-lake']
            },
            {
              id: 'secops-siem',
              kind: 'item',
              nature: 'product',
              enName: 'SIEM',
              viTitle: 'Quản lý sự kiện & lưu trữ log tuân thủ dài hạn (Sophos Next-Gen SIEM)',
              viBadge: 'Gói mở rộng (Add-on)',
              tierId: 'tier-threat-prevention',
              groupId: 'group-secops',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'next-gen-siem',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos Next-Gen SIEM',
              shortSummary:
                'Giải pháp SIEM thế hệ mới mở rộng trực tiếp trên Unified Context Lake cho Sophos XDR/MDR, thu thập log từ 500+ nguồn với 13 tháng lưu trữ chuẩn (mở rộng 3–10 năm) và tính phí theo User và Server.',
              headline:
                'Hợp nhất điều tra SOC và lưu trữ log kiểm toán dài hạn (ISO 27001, PCI-DSS) mà không đội chi phí theo GB log/ngày.',
              highlights: [
                'Lưu trữ dữ liệu tiêu chuẩn 13 tháng và tùy chọn Data Retention Add-on mở rộng lên 3, 5, 7 hoặc 10 năm.',
                'Thu thập và chuẩn hóa log bằng AI từ hệ sinh thái Sophos cùng 500+ nguồn CNTT, cloud và bảo mật bên thứ ba.',
                'Định giá dễ dự toán theo số lượng User và Server khớp gói XDR/MDR nền tảng, không tính phí theo lưu lượng GB.',
                'Vận hành cloud-native ngay trên Unified Context Lake dùng chung với XDR và MDR, tránh tách rời dữ liệu điều tra.'
              ],
              details: {
                overview:
                  'Sophos Next-Gen SIEM giải quyết bài toán chi phí lưu lượng log khó kiểm soát và độ phức tạp khi tự vận hành hệ thống SIEM truyền thống. Chuyên viên phân tích có thể truy vấn ngược dữ liệu lịch sử nhiều năm để phục vụ điều tra pháp chứng hoặc xuất báo cáo tuân thủ ISO 27001, PCI-DSS, SOC 2, HIPAA.',
                capabilities: [
                  'Phân tích cú pháp (AI log parsing) và chuẩn hóa đa nguồn tự động không cần viết parser thủ công.',
                  'Tìm kiếm lịch sử dài hạn nhanh chóng ngay trên cùng giao diện với màn hình điều tra sự cố XDR/MDR.',
                  'Cung cấp dữ liệu tuân thủ làm giàu cho báo cáo quản trị trên Sophos CISO Advantage.'
                ],
                architectureRole:
                  'Lớp lưu trữ lịch sử và phân tích log tuân thủ trong SECURITY OPERATIONS, mở rộng trực tiếp dung lượng thời gian của Unified Context Lake.',
                managementRelevance:
                  'Phù hợp với tổ chức tài chính, y tế, sản xuất, thương mại điện tử đang dùng XDR hoặc MDR có yêu cầu lưu log kiểm toán nhiều năm.',
                licensingOrScope:
                  'Là gói bổ sung (Add-on) yêu cầu bắt buộc có Sophos XDR hoặc Sophos MDR / MDR Plus trước (khớp 1:1 User và Server), kèm tùy chọn Data Retention Add-on 3, 5, 7 hoặc 10 năm.'
              },
              relatedProductIds: ['sophos-next-gen-siem', 'sophos-xdr', 'sophos-mdr'],
              requiresFusionIds: ['secops-xdr', 'srv-mdr'],
              relatedFusionIds: ['tier-unified-context-lake', 'secops-xdr', 'int-third-party']
            },
            {
              id: 'secops-itdr',
              kind: 'item',
              nature: 'product',
              enName: 'ITDR',
              viTitle: 'Phát hiện & ứng phó mối đe dọa danh tính (Sophos ITDR)',
              viBadge: 'Sản phẩm độc lập / Bổ sung',
              tierId: 'tier-threat-prevention',
              groupId: 'group-secops',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'itdr',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos ITDR (Identity Threat Detection & Response)',
              shortSummary:
                'Giám sát liên tục danh tính trên Microsoft Entra ID và Active Directory tại chỗ, chạy 160+ tiêu chí kiểm tra cấu hình mỗi 2 giờ, theo dõi lộ lọt Dark Web và chấm điểm rủi ro AI hằng ngày.',
              headline:
                'Phát hiện sớm chiếm đoạt tài khoản, vượt MFA, Kerberoasting và lạm dụng tài khoản hệ thống (Non-Human Identities) trước khi mã độc lan rộng.',
              highlights: [
                'Thực thi 160+ tiêu chí kiểm tra cấu hình định danh tự động mỗi 2 giờ (ánh xạ MITRE ATT&CK) trên Entra ID (P1/P2) và AD.',
                'Chấm điểm rủi ro AI hằng ngày cho từng người dùng, tài khoản đặc quyền và tài khoản hệ thống (Non-Human Identities: service principal, API key).',
                'Cảnh báo sớm khi thông tin đăng nhập nhân sự bị rò rỉ trong các tập dữ liệu trên Dark Web.',
                'Phát hiện đăng nhập bất thường (impossible travel), tấn công MFA fatigue, Kerberoasting và hỗ trợ thu hồi phiên / khóa tài khoản.'
              ],
              details: {
                overview:
                  'Nếu thẻ Identity ở nhóm CONTROLS nhấn mạnh kiểm soát phòng ngừa, thì Sophos ITDR trong SECURITY OPERATIONS chuyên trách phát hiện và phản ứng liên tục trước các cuộc tấn công nhắm vào danh tính. Sản phẩm có thể triển khai độc lập hoặc tích hợp trực tiếp vào Unified Context Lake cho XDR/MDR.',
                capabilities: [
                  'Phát hiện sai cấu hình đặc quyền dư thừa, mật khẩu không hết hạn và chuỗi leo thang quyền trên AD/Entra ID.',
                  'Cung cấp ngữ cảnh rủi ro danh tính tức thì để XDR/MDR đối chiếu với hành vi trên thiết bị đầu cuối và mạng.',
                  'Hỗ trợ hành động ứng phó như thu hồi phiên đăng nhập, buộc đặt lại mật khẩu hoặc chuyển xử lý sang MDR.'
                ],
                architectureRole:
                  'Cảm biến và công cụ phản ứng danh tính chuyên sâu trong SECURITY OPERATIONS, nối thẳng vào Unified Context Lake.',
                managementRelevance:
                  'Bảo vệ cả doanh nghiệp tự vận hành lẫn khách hàng sử dụng dịch vụ Sophos MDR 24/7.',
                licensingOrScope:
                  'Cấp phép độc lập (không bắt buộc XDR/MDR) hoặc bổ sung cho XDR/MDR, tính theo User được bảo vệ (1–3 năm hoặc MSP Flex hằng tháng; yêu cầu Microsoft Entra ID P1/P2 hoặc On-prem AD).'
              },
              relatedProductIds: ['sophos-itdr', 'sophos-xdr', 'sophos-mdr'],
              relatedFusionIds: ['ctrl-identity', 'srv-security-assessments', 'secops-xdr']
            },
            {
              id: 'secops-ndr',
              kind: 'item',
              nature: 'product',
              enName: 'NDR',
              viTitle: 'Phát hiện & phản ứng mối đe dọa mạng (Sophos NDR)',
              viBadge: 'Sản phẩm độc lập / Bổ sung',
              tierId: 'tier-threat-prevention',
              groupId: 'group-secops',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'ndr',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos NDR (Network Detection & Response)',
              shortSummary:
                'Giám sát thụ động lưu lượng nội bộ (East–West) và biên mạng (North–South) qua SPAN/TAP để phát hiện sớm hành vi lây lan ngang trong mạng nội bộ (lateral movement), kênh C2, thiết bị IoT/OT bị xâm nhập và rò rỉ dữ liệu mã hóa.',
              headline:
                'Mở rộng tầm nhìn sâu vào mạng nội bộ và bảo vệ các thiết bị không thể cài agent mà không ảnh hưởng đường truyền.',
              highlights: [
                'Triển khai thụ động (out-of-band qua cổng SPAN/TAP) bằng cảm biến máy ảo (VMware, Hyper-V, KVM, AWS) hoặc phần cứng.',
                'Phân tích lưu lượng mã hóa TLS bằng Deep Learning dựa trên metadata mà không cần giải mã làm chậm băng thông.',
                'Phát hiện thiết bị lạ (Rogue devices), thiết bị IoT/OT bị chiếm quyền, quét cổng nội bộ và thuật toán sinh tên miền (DGA).',
                'Triển khai độc lập trên Sophos Fusion hoặc đẩy dữ liệu trực tiếp vào Unified Context Lake cho XDR và MDR.'
              ],
              details: {
                overview:
                  'Sophos NDR lấp đầy khoảng trống giám sát bên trong mạng LAN và trung tâm dữ liệu nơi lưu lượng giữa các máy chủ hoặc thiết bị OT/IoT không đi qua tường lửa biên. Giải pháp đặc biệt quan trọng với nhà máy sản xuất, bệnh viện, tổ chức tài chính hoặc hệ thống có máy chủ cũ không cài được agent.',
                capabilities: [
                  'Nhận diện sớm dấu hiệu lây lan ngang qua SMB/RDP, kênh điều khiển C2 và hành vi tuồn dữ liệu ngầm (Data Exfiltration).',
                  'Tương quan luồng mạng bất thường với tiến trình trên máy chủ và cảnh báo danh tính khi tích hợp XDR/MDR.',
                  'Không ảnh hưởng đến hiệu năng mạng vận hành thực tế (Production) nhờ kiến trúc nhận bản sao lưu lượng thụ động.'
                ],
                architectureRole:
                  'Mắt xích giám sát mạng nội bộ trong SECURITY OPERATIONS, bổ sung tầm nhìn lưu lượng nội bộ (East–West) bên cạnh Sophos Firewall.',
                managementRelevance:
                  'Vận hành độc lập bởi đội ngũ mạng/SOC của khách hàng hoặc chuyển trực tiếp cảnh báo cho Sophos MDR 24/7.',
                licensingOrScope:
                  'Cấp phép độc lập (không bắt buộc XDR/MDR trước) hoặc bổ sung cho XDR/MDR, tính theo User và Server (1–3 năm hoặc MSP Flex hằng tháng) kèm hạ tầng sensor.'
              },
              relatedProductIds: ['sophos-ndr', 'sophos-firewall', 'sophos-xdr', 'sophos-mdr'],
              relatedFusionIds: ['ctrl-firewall', 'secops-xdr', 'tier-unified-context-lake']
            },
            {
              id: 'secops-soar',
              kind: 'item',
              nature: 'capability',
              enName: 'SOAR',
              viTitle: 'Điều phối, tự động hóa & phản ứng an ninh (SOAR tích hợp)',
              viBadge: 'Năng lực tích hợp sẵn',
              tierId: 'tier-threat-prevention',
              groupId: 'group-secops',
              tierOrder: 2,
              spanRows: 1,
              accentColor: '#5B16F5',
              iconKey: 'ciso-advantage',
              managementModels: ALL_MODELS,
              officialRef: 'Năng lực tích hợp trong Sophos XDR (Secureworks Taegis™ Playbooks), Synchronized Security™ & Integrations Marketplace (không phải SKU riêng)',
              shortSummary:
                'Năng lực điều phối và tự động hóa quy trình phản ứng (SOAR) được tích hợp sẵn trong Sophos XDR, Synchronized Security™ và hệ sinh thái 500+ tích hợp để rút ngắn thời gian cô lập mối đe dọa.',
              headline:
                'Tự động hóa và chuẩn hóa các bước phản ứng liên lớp từ làm giàu thông tin đến cô lập thiết bị và khóa tài khoản.',
              highlights: [
                'Tích hợp sẵn trong Sophos XDR (kế thừa playbook từ Secureworks Taegis™) — không cần mua một gói SKU "Sophos SOAR" tách rời.',
                'Thực thi chuỗi hành động phối hợp: cô lập Endpoint, thu hồi phiên/khóa tài khoản AD/Entra ID và chặn IP trên Firewall.',
                'Kết nối hành động phản ứng tới các công cụ bên thứ ba thông qua Integrations Marketplace (Response Actions).',
                'Vận hành theo nguyên tắc kiểm soát rủi ro: tự động hóa quy trình lặp lại nhưng giữ ngưỡng phê duyệt con người với tác động lớn.'
              ],
              details: {
                overview:
                  'Trên Sophos Fusion, SOAR là năng lực kiến trúc tích hợp sẵn thay vì một sản phẩm bán lẻ độc lập. Năng lực này kết hợp cơ chế phản xạ tức thì của Synchronized Security™ (qua Security Heartbeat™) với các playbook tự động và bán tự động trong Sophos XDR/MDR trên dữ liệu Unified Context Lake.',
                capabilities: [
                  'Tự động làm giàu ngữ cảnh cảnh báo (threat enrichment), tra cứu danh tiếng IP/hash/tài khoản trước khi báo cho chuyên viên SOC.',
                  'Cung cấp các bộ playbook tiêu chuẩn sẵn sàng dùng ngay sau khi kích hoạt nhằm giảm công sức lập trình quy trình phức tạp.',
                  'Đồng bộ trạng thái xử lý vụ việc giữa công cụ nội bộ Sophos và nền tảng của bên thứ ba.'
                ],
                architectureRole:
                  'Lớp tự động hóa phản ứng trong SECURITY OPERATIONS, chuyển kết quả phân tích từ AI và SOC thành hành động trên CONTROLS và INTEGRATIONS.',
                managementRelevance:
                  'Giảm tải thao tác lặp lại cho đội SOC nội bộ (Managed by Customers/Partners) và gia tăng tốc độ xử lý của Agentic AI/Sophos MDR.',
                licensingOrScope:
                  'Năng lực tích hợp sẵn (built-in capability) khi doanh nghiệp triển khai Sophos XDR, Sophos MDR hoặc cơ chế Synchronized Security™ giữa các sản phẩm Sophos — không có SKU riêng.'
              },
              relatedProductIds: ['sophos-xdr', 'sophos-mdr', 'sophos-endpoint', 'sophos-firewall'],
              relatedFusionIds: ['secops-xdr', 'int-third-party', 'aiae-adaptive-attack-protection']
            }
          ]
        }
      ]
    },
    {
      id: 'tier-threat-intel',
      kind: 'tier',
      nature: 'architecture',
      enName: 'THREAT INTELLIGENCE',
      viTitle: 'Tầng 3: Tình báo mối đe dọa, AI, tự động hóa & kỹ thuật phát hiện',
      viBadge: 'Tầng kiến trúc #3',
      tierId: 'tier-threat-intel',
      groupId: null,
      tierOrder: 3,
      layout: 'split-2',
      accentColor: '#007CEB',
      iconKey: 'ai-defense',
      managementModels: ALL_MODELS,
      officialRef: 'Sophos X-Ops & AI, Automation and Engineering Layer',
      shortSummary:
        'Tầng trí tuệ và kỹ thuật phát hiện của Sophos Fusion, quy tụ lực lượng nghiên cứu Sophos X-Ops cùng hệ thống AI, tự động hóa và logic phát hiện bảo vệ hơn 625.000 tổ chức toàn cầu.',
      headline:
        'Biến dữ liệu tấn công thực tế toàn cầu thành mô hình AI, quy tắc phát hiện và cơ chế ngăn chặn tự động cập nhật liên tục.',
      highlights: [
        'SOPHOS X-OPS (5 trụ cột): Adversary Tracking, Threat Research, Breach Forensics, Malware Analysis và Industry Collaboration.',
        'AI, AUTOMATION & ENGINEERING (5 năng lực): Adaptive Attack Protection, Critical Attack Warning, Security Analytics, Detection Logic và Threat Protection.',
        'Tạo vòng lặp trí tuệ cộng hưởng (Compounding Intelligence) từ hơn 625.000 tổ chức được bảo vệ.',
        'Cung cấp trực tiếp bộ phát hiện, chỉ báo IOC và cơ chế nâng mức bảo vệ cho Tầng 1 và Tầng 2.'
      ],
      details: {
        overview:
          'Tầng THREAT INTELLIGENCE là trung tâm nghiên cứu và kỹ thuật phía sau hiệu quả phòng thủ của Sophos Fusion. Mọi phát hiện mới từ các ca ứng phó sự cố, mẫu mã độc hay chiến dịch ransomware đều được phân tích và đưa nhanh thành thuật toán phát hiện, cảnh báo và cơ chế ngăn chặn cho toàn bộ khách hàng.',
        capabilities: [
          'Kết hợp sức mạnh của SophosLabs, Sophos SecOps, Sophos AI và Secureworks Counter Threat Unit (CTU).',
          'Biến dữ liệu tình báo thành tính năng thực tế như Adaptive Attack Protection hay Critical Attack Warning.',
          'Cân bằng giữa phát hiện hành vi lẩn tránh tinh vi và kiểm soát tỷ lệ cảnh báo giả trên môi trường vận hành thật.'
        ],
        architectureRole:
          'Đứng ngay trên Unified Context Lake (Tầng 4), cung cấp trí tuệ phát hiện và mô hình AI để diễn giải dữ liệu ngữ cảnh cho Tầng 2 và Tầng 1.',
        managementRelevance:
          'Vận hành liên tục ở tầng nền tảng bởi Sophos nhằm tự động nâng cao sức mạnh phòng thủ cho mọi khách hàng và đối tác.',
        licensingOrScope:
          'Là tầng năng lực cốt lõi tích hợp xuyên suốt nền tảng Sophos Fusion, không bán tách rời như một giấy phép đơn lẻ.'
      },
      relatedProductIds: ['sophos-mdr', 'sophos-xdr', 'sophos-endpoint', 'sophos-firewall'],
      relatedFusionIds: ['group-x-ops', 'group-ai-automation', 'tier-unified-context-lake'],
      childIds: ['group-x-ops', 'group-ai-automation'],
      groups: [
        {
          id: 'group-x-ops',
          kind: 'group',
          nature: 'category-group',
          enName: 'SOPHOS X-OPS',
          viTitle: 'Lực lượng tình báo mối đe dọa liên ngành Sophos X-Ops',
          viBadge: 'Nhóm tình báo mối đe dọa',
          tierId: 'tier-threat-intel',
          groupId: null,
          tierOrder: 3,
          gridClass: 'sp-fusion-grid--1x5',
          accentColor: '#007CEB',
          iconKey: 'phish',
          managementModels: ALL_MODELS,
          officialRef: 'Sophos X-Ops (SophosLabs + Sophos SecOps + Sophos AI + Secureworks Counter Threat Unit)',
          shortSummary:
            'Đơn vị tình báo mối đe dọa đa chuyên môn hợp nhất SophosLabs, Sophos SecOps, Sophos AI và Secureworks Counter Threat Unit (CTU) để theo dõi tin tặc và củng cố phòng thủ.',
          headline:
            'Kết nối trực tiếp nghiên cứu mã độc, pháp chứng sự cố và dữ liệu AI để biến hiểu biết về kẻ tấn công thành biện pháp bảo vệ.',
          highlights: [
            'Theo dõi liên tục các nhóm ransomware, APT và hạ tầng C2 trên toàn cầu cùng kênh Dark Web.',
            'Nghiên cứu lỗ hổng zero-day và công bố báo cáo thực chiến uy tín như Active Adversary Report.',
            'Phân tích pháp chứng hậu sự cố (Breach Forensics) và dịch ngược mã độc (Malware Analysis).',
            'Hợp tác chia sẻ tình báo với cơ quan thực thi pháp luật, hãng phần mềm và cộng đồng an ninh mạng.'
          ],
          details: {
            overview:
              'SOPHOS X-OPS phá vỡ rào cản giữa nhóm nghiên cứu mẫu độc hại, nhóm khoa học dữ liệu AI và đội ngũ trực tiếp ứng phó sự cố ngoài hiện trường. Sự kết hợp này được tăng cường bởi đội ngũ tình báo Secureworks Counter Threat Unit (CTU), giúp cập nhật chỉ báo mối đe dọa vào sản phẩm nhanh hơn.',
            capabilities: [
              'Đưa trực tiếp dữ liệu IP/tên miền độc hại vào Active Threat Response trên Sophos Firewall và săn tìm trong MDR.',
              'Đào tạo các mô hình Deep Learning AI dựa trên hàng triệu mẫu mã độc và chuỗi hành vi xâm nhập thực tế.',
              'Cung cấp tri thức nền tảng cho các chiến dịch diễn tập Intel-Led Red Team Exercises.'
            ],
            architectureRole:
              'Nhóm bên trái của Tầng 3, cung cấp tri thức con người và dữ liệu tình báo thực tế cho khối AI, Automation & Engineering.',
            managementRelevance:
              'Mọi khách hàng sử dụng sản phẩm hoặc dịch vụ Sophos đều gián tiếp hưởng lợi từ luồng tình báo cập nhật liên tục của Sophos X-Ops.',
            licensingOrScope:
              'Đơn vị nghiên cứu và tình báo tích hợp sẵn trong hệ sinh thái Sophos Fusion (không phải SKU riêng).'
          },
          relatedProductIds: ['sophos-mdr', 'sophos-xdr', 'sophos-firewall'],
          relatedFusionIds: ['xops-adversary-tracking', 'xops-threat-research', 'xops-breach-forensics', 'xops-malware-analysis', 'xops-industry-collaboration'],
          childIds: ['xops-adversary-tracking', 'xops-threat-research', 'xops-breach-forensics', 'xops-malware-analysis', 'xops-industry-collaboration'],
          items: [
            {
              id: 'xops-adversary-tracking',
              kind: 'item',
              nature: 'capability',
              enName: 'Adversary Tracking',
              viTitle: 'Theo dõi & lập hồ sơ nhóm tấn công',
              viBadge: 'Năng lực tình báo X-Ops',
              tierId: 'tier-threat-intel',
              groupId: 'group-x-ops',
              tierOrder: 3,
              spanRows: 1,
              accentColor: '#007CEB',
              iconKey: 'ndr',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos X-Ops & Secureworks Counter Threat Unit (CTU) — Adversary Tracking',
              shortSummary:
                'Giám sát liên tục hoạt động của các nhóm tin tặc, nhánh ransomware và APT trên telemetry toàn cầu lẫn các kênh Dark Web để nắm bắt chiến thuật và hạ tầng điều khiển (C2).',
              headline:
                'Theo sát cách thức vận hành và công cụ của kẻ tấn công để phòng thủ đón đầu thay vì chỉ phản ứng bị động.',
              highlights: [
                'Theo dõi vòng đời, hạ tầng C2 và chiến thuật/kỹ thuật (TTPs theo MITRE ATT&CK) của các nhóm tấn công đang hoạt động.',
                'Kết hợp dữ liệu giám sát từ hơn 625.000 tổ chức cùng tình báo Dark Web từ Sophos X-Ops và CTU.',
                'Cập nhật nguồn tin chặn chủ động (Active Threat Response) cho Sophos Firewall và quy tắc săn tìm cho MDR.',
                'Làm dữ liệu đầu vào thực tế cho các bài diễn tập Intel-Led Red Team trong Advisory Services.'
              ],
              details: {
                overview:
                  'Adversary Tracking giúp hệ sinh thái Sophos không chỉ nhận diện từng tệp độc hại rời rạc mà còn hiểu rõ tổ chức nào đứng sau chiến dịch, chúng thường khai thác lỗ hổng gì và hay sử dụng công cụ nào để lây lan ngang.',
                capabilities: [
                  'Lập hồ sơ nhóm tin tặc nhắm vào từng lĩnh vực (tài chính, sản xuất, y tế, bán lẻ) và khu vực địa lý.',
                  'Nhận diện sớm sự thay đổi công cụ (như chuyển sang lạm dụng RMM hợp pháp hoặc đánh cắp cookie phiên).',
                  'Cảnh báo nhanh tới các tổ chức có bề mặt tấn công tương đồng.'
                ],
                architectureRole:
                  'Trụ cột theo dõi đối thủ trong SOPHOS X-OPS, cung cấp ngữ cảnh mối đe dọa cho Detection Logic và Security Analytics.',
                managementRelevance:
                  'Hỗ trợ đội MDR, chuyên gia kiểm thử và quản trị viên tường lửa chủ động chặn kết nối tới hạ tầng tấn công đã biết.',
                licensingOrScope:
                  'Năng lực nghiên cứu tình báo tích hợp sẵn trong nền tảng Sophos Fusion.'
              },
              relatedProductIds: ['sophos-mdr', 'sophos-firewall', 'sophos-xdr'],
              relatedFusionIds: ['xops-threat-research', 'srv-red-team-exercises', 'ctrl-firewall']
            },
            {
              id: 'xops-threat-research',
              kind: 'item',
              nature: 'capability',
              enName: 'Threat Research',
              viTitle: 'Nghiên cứu mối đe dọa & công bố báo cáo chuyên sâu',
              viBadge: 'Năng lực nghiên cứu X-Ops',
              tierId: 'tier-threat-intel',
              groupId: 'group-x-ops',
              tierOrder: 3,
              spanRows: 1,
              accentColor: '#007CEB',
              iconKey: 'advisory',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos X-Ops Threat Research & Active Adversary Report',
              shortSummary:
                'Nghiên cứu chuyên sâu các lỗ hổng zero-day, xu hướng kỹ thuật tấn công mới (như lạm dụng AI, tấn công chuỗi cung ứng) và xuất bản báo cáo thực tế như Active Adversary Report.',
              headline:
                'Tổng hợp xu hướng tấn công từ dữ liệu thực chiến để giúp tổ chức ưu tiên đúng điểm yếu cần bảo vệ.',
              highlights: [
                'Phân tích sâu các lỗ hổng nghiêm trọng mới công bố, kỹ thuật né tránh MFA và xu hướng tấn công chuỗi cung ứng.',
                'Xuất bản định kỳ báo cáo Active Adversary Report và các playbook hướng dẫn phòng thủ thực tế.',
                'Xác thực giả thuyết nghiên cứu trực tiếp từ dữ liệu sự cố thực tế do đội ngũ IR và MDR ghi nhận.',
                'Cập nhật kết quả nghiên cứu thành khuyến nghị cho Vulnerability Management và cảnh báo sớm khách hàng.'
              ],
              details: {
                overview:
                  'Threat Research biến khối lượng lớn dữ liệu sự cố thô thành tri thức có cấu trúc cho cả cộng đồng kỹ thuật lẫn cấp lãnh đạo. Các nghiên cứu về thời gian ẩn mình trong mạng (dwell time) của tin tặc hay nguyên nhân gốc rễ phổ biến giúp doanh nghiệp điều chỉnh chiến lược phòng thủ sát thực tế.',
                capabilities: [
                  'Công bố phân tích kỹ thuật về các chiến dịch tấn công mới nổi và lỗ hổng biên mạng bị khai thác hàng loạt.',
                  'Đánh giá cách kẻ tấn công lạm dụng công cụ AI hoặc tự động hóa để điều chỉnh biện pháp đối phó.',
                  'Hỗ trợ cố vấn chuyên môn cho các bản tin mối đe dọa trong gói Incident Readiness.'
                ],
                architectureRole:
                  'Trụ cột nghiên cứu xu hướng của SOPHOS X-OPS, định hướng cập nhật cho Detection Logic và Threat Protection.',
                managementRelevance:
                  'Cung cấp cơ sở thực chứng cho CISO/IT Manager khi giải trình ưu tiên đầu tư và vá lỗi.',
                licensingOrScope:
                  'Năng lực nghiên cứu cốt lõi của Sophos X-Ops, đồng hành cùng toàn bộ giải pháp Sophos Fusion.'
              },
              relatedProductIds: ['sophos-mdr', 'sophos-xdr', 'sophos-ciso-advantage'],
              relatedFusionIds: ['xops-adversary-tracking', 'xops-breach-forensics', 'srv-vulnerability-management']
            },
            {
              id: 'xops-breach-forensics',
              kind: 'item',
              nature: 'capability',
              enName: 'Breach Forensics',
              viTitle: 'Pháp chứng điều tra hậu sự cố',
              viBadge: 'Năng lực pháp chứng X-Ops',
              tierId: 'tier-threat-intel',
              groupId: 'group-x-ops',
              tierOrder: 3,
              spanRows: 1,
              accentColor: '#007CEB',
              iconKey: 'edr',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos X-Ops Breach Forensics & Post-Incident Telemetry Feedback',
              shortSummary:
                'Phân tích điều tra số từ các vụ xâm nhập thực tế để dựng lại chuỗi tấn công từ điểm xâm nhập đầu, lạm dụng danh tính đến lây lan ngang, qua đó gia cố khả năng phát hiện cho toàn hệ sinh thái.',
              headline:
                'Biến bài học từ mỗi vụ điều tra thực tế thành lớp phòng vệ mới cho cộng đồng doanh nghiệp.',
              highlights: [
                'Dựng lại dòng thời gian sự cố từ bộ nhớ, ổ đĩa và log trong các ca Sophos Incident Response và MDR.',
                'Làm rõ kỹ thuật mới mà kẻ tấn công dùng để vượt lớp bảo vệ, lạm dụng danh tính hoặc xâm nhập môi trường cloud.',
                'Ẩn danh hóa bài học kỹ thuật (bảo mật thông tin khách hàng) để huấn luyện mô hình và quy tắc phát hiện mới.',
                'Giúp rút ngắn khoảng thời gian từ khi phát hiện một thủ đoạn xâm nhập mới đến khi cập nhật luật bảo vệ.'
              ],
              details: {
                overview:
                  'Breach Forensics đóng vai trò vòng phản hồi thực chiến trong kiến trúc Sophos Fusion. Mọi dấu vết bất thường phát hiện trong quá trình xử lý sự cố thực tế đều được mổ xẻ để tìm ra điểm mù và vá kịp thời trên quy mô toàn cầu.',
                capabilities: [
                  'Truy vết chuỗi hành vi từ tài khoản bị lộ, công cụ dò quét nội bộ đến giai đoạn triển khai ransomware.',
                  'Xác định các chỉ báo sớm (early indicators) để cảnh báo trước khi giai đoạn mã hóa hay đánh cắp dữ liệu diễn ra.',
                  'Phối hợp trực tiếp giữa nhóm DFIR (Tầng 1) và kỹ sư viết luật phát hiện (Tầng 3).'
                ],
                architectureRole:
                  'Cầu nối tri thức giữa kinh nghiệm thực chiến của Incident Response/MDR và nhóm AI, Automation & Engineering.',
                managementRelevance:
                  'Đảm bảo dữ liệu khách hàng được bảo mật nghiêm ngặt trong khi tri thức kỹ thuật chung giúp nâng cao sức đề kháng toàn hệ thống.',
                licensingOrScope:
                  'Năng lực phân tích nội bộ của Sophos X-Ops gắn liền với hoạt động MDR và Incident Response.'
              },
              relatedProductIds: ['sophos-mdr', 'sophos-edr', 'sophos-xdr'],
              relatedFusionIds: ['srv-incident-response', 'aiae-detection-logic', 'xops-malware-analysis']
            },
            {
              id: 'xops-malware-analysis',
              kind: 'item',
              nature: 'capability',
              enName: 'Malware Analysis',
              viTitle: 'Phân tích & dịch ngược mã độc',
              viBadge: 'Năng lực phân tích mã độc',
              tierId: 'tier-threat-intel',
              groupId: 'group-x-ops',
              tierOrder: 3,
              spanRows: 1,
              accentColor: '#007CEB',
              iconKey: 'endpoint',
              managementModels: ALL_MODELS,
              officialRef: 'SophosLabs / Sophos X-Ops Malware Analysis',
              shortSummary:
                'Dịch ngược và phân tích hành vi các mẫu mã độc, trình tải (loader), mã độc đánh cắp thông tin (infostealer) và biến thể ransomware mới để phát hiện kỹ thuật né tránh và huấn luyện AI.',
              headline:
                'Giải mã cấu trúc và hành vi lẩn tránh của mã độc mới để cập nhật kịp thời cho các lớp chặn Endpoint, Email và Firewall.',
              highlights: [
                'Phân tích mẫu mã độc thu thập từ cảm biến toàn cầu, môi trường Sandbox và các ca ứng phó thực tế.',
                'Mổ xẻ mã độc đánh cắp thông tin (infostealers), ransomware mới, script làm rối và kỹ thuật nạp mã độc vào bộ nhớ.',
                'Tạo dữ liệu huấn luyện chất lượng cao cho các mô hình Deep Learning AI và quy tắc hành vi.',
                'Đẩy nhanh chữ ký, chỉ báo IOC và luật ngăn chặn xuống Endpoint, Email và Firewall.'
              ],
              details: {
                overview:
                  'Malware Analysis kết hợp tự động hóa phân tích tĩnh/động với kỹ năng dịch ngược chuyên sâu của các nhà phân tích SophosLabs thuộc Sophos X-Ops. Nhờ đó, hệ thống kịp thời bắt kịp các biến thể mã độc thay đổi liên tục nhằm vượt qua kiểm tra chữ ký truyền thống.',
                capabilities: [
                  'Trích xuất cấu hình ẩn, địa chỉ C2 và cơ chế tự bảo vệ của mã độc trong môi trường cô lập an toàn.',
                  'Phát hiện các dòng infostealer đánh cắp mật khẩu/cookie trình duyệt — nguyên nhân dẫn đến nhiều vụ xâm nhập danh tính.',
                  'Cải tiến độ chính xác của mô hình học sâu nhằm giảm báo động nhầm với phần mềm hợp pháp.'
                ],
                architectureRole:
                  'Nguồn cung cấp tri thức mã độc trực tiếp cho Threat Protection (Endpoint/Email/Firewall) và Detection Logic.',
                managementRelevance:
                  'Bảo vệ liên tục thiết bị người dùng và hộp thư doanh nghiệp trước biến thể mã độc mới mà không cần IT tự nghiên cứu mẫu.',
                licensingOrScope:
                  'Năng lực cốt lõi của Sophos X-Ops phục vụ toàn bộ sản phẩm phòng ngừa và phát hiện trong Sophos Fusion.'
              },
              relatedProductIds: ['sophos-endpoint', 'sophos-email', 'sophos-firewall'],
              relatedFusionIds: ['aiae-threat-protection', 'xops-breach-forensics', 'ctrl-endpoint', 'ctrl-email']
            },
            {
              id: 'xops-industry-collaboration',
              kind: 'item',
              nature: 'capability',
              enName: 'Industry Collaboration',
              viTitle: 'Hợp tác chia sẻ tình báo an ninh toàn ngành',
              viBadge: 'Hợp tác cộng đồng & pháp lý',
              tierId: 'tier-threat-intel',
              groupId: 'group-x-ops',
              tierOrder: 3,
              spanRows: 1,
              accentColor: '#007CEB',
              iconKey: 'workspace-protection',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos X-Ops Industry Collaboration',
              shortSummary:
                'Chia sẻ chỉ báo mối đe dọa và phối hợp ứng phó cùng cộng đồng an ninh mạng, cơ quan thực thi pháp luật, nhà cung cấp phần mềm và các nền tảng bảo mật khác nhằm ngăn chặn chiến dịch tấn công quy mô lớn.',
              headline:
                'Mở rộng tầm nhìn vượt khỏi ranh giới một hãng đơn lẻ nhờ mạng lưới chia sẻ tình báo và phối hợp đa tổ chức.',
              highlights: [
                'Chia sẻ chỉ báo tấn công (IOCs) và cảnh báo chiến dịch quy mô lớn với cộng đồng an ninh mạng quốc tế.',
                'Phối hợp có trách nhiệm với nhà phát triển phần mềm khi phát hiện lỗ hổng mới để kịp thời phát hành bản vá.',
                'Hỗ trợ cung cấp dữ liệu kỹ thuật cho các cơ quan thực thi pháp luật trong hoạt động triệt phá hạ tầng tội phạm mạng.',
                'Tuân thủ quy trình tiết lộ lỗ hổng có trách nhiệm và chuẩn mực bảo mật thông tin khi trao đổi dữ liệu.'
              ],
              details: {
                overview:
                  'Tội phạm mạng hoạt động xuyên biên giới và nhắm vào nhiều nền tảng công nghệ cùng lúc. Thông qua Industry Collaboration, Sophos X-Ops đóng góp và tiếp nhận dữ liệu tình báo từ các liên minh an ninh mạng, giúp làm giàu thêm lớp phòng thủ cho khách hàng trên toàn thế giới.',
                capabilities: [
                  'Đẩy nhanh khả năng vô hiệu hóa tên miền độc hại, máy chủ C2 và hạ tầng lừa đảo liên quan.',
                  'Cảnh báo sớm cho hệ sinh thái khi xuất hiện lỗ hổng ảnh hưởng rộng tới phần mềm doanh nghiệp phổ biến.',
                  'Bổ trợ cho kiến trúc mở của Sophos Fusion trong việc phối hợp bảo mật đa nhà cung cấp.'
                ],
                architectureRole:
                  'Mở rộng nguồn dữ liệu đầu vào bên ngoài của SOPHOS X-OPS, góp phần tạo hiệu ứng Compounding Intelligence cho nền tảng.',
                managementRelevance:
                  'Mang lại lợi thế phòng thủ tập thể cho doanh nghiệp sử dụng Sophos Fusion mà không cần tự thiết lập mạng lưới trao đổi tình báo riêng.',
                licensingOrScope:
                  'Hoạt động hợp tác tình báo thường trực của Sophos X-Ops trong hệ sinh thái Sophos Fusion.'
              },
              relatedProductIds: ['sophos-mdr', 'sophos-xdr', 'sophos-ciso-advantage'],
              relatedFusionIds: ['xops-threat-research', 'xops-adversary-tracking', 'foundation-ai-native']
            }
          ]
        },
        {
          id: 'group-ai-automation',
          kind: 'group',
          nature: 'category-group',
          enName: 'AI, AUTOMATION & ENGINEERING',
          viTitle: 'Trí tuệ nhân tạo, tự động hóa & kỹ thuật phòng thủ',
          viBadge: 'Nhóm AI & kỹ thuật phát hiện',
          tierId: 'tier-threat-intel',
          groupId: null,
          tierOrder: 3,
          gridClass: 'sp-fusion-grid--1x5',
          accentColor: '#007CEB',
          iconKey: 'ai-defense',
          managementModels: ALL_MODELS,
          officialRef: 'Sophos Fusion AI, Automation & Engineering Layer',
          shortSummary:
            'Tầng kỹ thuật, học máy và tự động hóa ứng dụng tình báo Sophos X-Ops cùng telemetry đa miền để tạo tính năng nâng mức bảo vệ tự động, cảnh báo diện rộng, phân tích và logic phát hiện.',
          headline:
            'Ứng dụng AI và tự động hóa để phòng vệ ở tốc độ máy dưới sự giám sát của chuyên gia.',
          highlights: [
            'Adaptive Attack Protection & Critical Attack Warning: tính năng chuyên biệt giúp kìm hãm kẻ tấn công trực tiếp và gom cảnh báo đa máy.',
            'Security Analytics, Detection Logic & Threat Protection: năng lực kỹ thuật lõi xuyên suốt các lớp sản phẩm.',
            'Hỗ trợ Agentic AI sàng lọc nhiễu và tự động xử lý ~52% vụ việc MDR đủ điều kiện trong ~89 giây.',
            'Hoạt động trong ranh giới giám sát của chuyên gia (Human-in-the-loop / Human-on-the-loop).'
          ],
          details: {
            overview:
              'AI, AUTOMATION & ENGINEERING là cầu nối biến dữ liệu thô và nghiên cứu của X-Ops thành sức mạnh bảo vệ tự động hằng ngày. Nhóm này kết hợp cả hai tính năng định danh rõ ràng trong Sophos Endpoint/Fusion (Adaptive Attack Protection, Critical Attack Warning) lẫn ba năng lực nền tảng cốt lõi (Security Analytics, Detection Logic, Threat Protection).',
            capabilities: [
              'Tự động nâng mức siết chặt phòng thủ khi phát hiện thao tác tấn công trực tiếp mà chưa cần cắt mạng toàn bộ máy.',
              'Gom nhiều chỉ báo nghiêm trọng trên nhiều máy thành một cảnh báo ưu tiên cao duy nhất.',
              'Liên tục tinh chỉnh bộ luật phát hiện (MITRE ATT&CK) và thuật toán Deep Learning để giảm cảnh báo giả.'
            ],
            architectureRole:
              'Nhóm bên phải của Tầng 3, vận hành trực tiếp trên Unified Context Lake để phục vụ Security Operations, Controls và Services.',
            managementRelevance:
              'Giúp giảm tải vận hành rõ rệt cho IT nội bộ, đối tác MSP và đội ngũ Sophos MDR.',
            licensingOrScope:
              'Gồm các tính năng và năng lực kỹ thuật tích hợp sẵn trong các sản phẩm Sophos (Endpoint, Firewall, Email, EDR, XDR, MDR) — không bán tách rời.'
          },
          relatedProductIds: ['sophos-endpoint', 'sophos-xdr', 'sophos-mdr', 'sophos-ai-defense'],
          relatedFusionIds: [
            'aiae-adaptive-attack-protection',
            'aiae-critical-attack-warning',
            'aiae-security-analytics',
            'aiae-detection-logic',
            'aiae-threat-protection'
          ],
          childIds: [
            'aiae-adaptive-attack-protection',
            'aiae-critical-attack-warning',
            'aiae-security-analytics',
            'aiae-detection-logic',
            'aiae-threat-protection'
          ],
          items: [
            {
              id: 'aiae-adaptive-attack-protection',
              kind: 'item',
              nature: 'capability',
              enName: 'Adaptive Attack Protection',
              viTitle: 'Bảo vệ thích ứng khi bị tấn công trực tiếp',
              viBadge: 'Tính năng Sophos Endpoint',
              tierId: 'tier-threat-intel',
              groupId: 'group-ai-automation',
              tierOrder: 3,
              spanRows: 1,
              accentColor: '#007CEB',
              iconKey: 'shield',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos Endpoint — Adaptive Attack Protection (Disrupt Mode)',
              shortSummary:
                'Tính năng phòng thủ thích ứng trong Sophos Endpoint tự động kích hoạt chế độ siết chặt (Disrupt Mode) khi phát hiện kẻ tấn công điều khiển trực tiếp trên thiết bị (hands-on-keyboard), giúp kìm hãm xâm nhập để kéo dài thời gian ứng phó.',
              headline:
                'Tự động nâng hàng rào bảo vệ trên máy trạm/máy chủ đang bị nhắm tới mà không cần chờ quản trị viên thao tác.',
              highlights: [
                'Phát hiện hành vi kẻ tấn công điều khiển trực tiếp và tự động chuyển thiết bị sang chế độ bảo vệ nâng cao (Disrupt Mode).',
                'Chặn các hành động quản trị thường bị lạm dụng như công cụ truy cập từ xa, xóa log hoặc khởi động lại vào Safe Mode.',
                'Hỗ trợ bật tự động theo phát hiện hành vi hoặc kích hoạt thủ công từ bảng điều khiển/API khi cần.',
                'Giới hạn theo thời gian và có thể hoàn tác, tránh gây bất tiện cho công việc IT khi không có tấn công.'
              ],
              details: {
                overview:
                  'Trong nhiều vụ tấn công ransomware hiện đại, tin tặc không chỉ thả một tệp mã độc mà điều khiển trực tiếp từ xa để tắt công cụ bảo vệ hoặc mở đường triển khai mã hóa. Adaptive Attack Protection tự động phản xạ bằng cách dựng thêm lớp rào cản tạm thời ngay trên thiết bị bị nhắm mục tiêu, mua thêm thời gian quý giá cho IT hoặc MDR xử lý.',
                capabilities: [
                  'Ngăn chặn các kỹ thuật vượt mặt bảo vệ thông qua Safe Mode hoặc vô hiệu hóa dịch vụ an ninh.',
                  'Áp dụng các quy tắc chặn bổ sung ở mức nghiêm ngặt hơn bình thường trong suốt cửa sổ tấn công.',
                  'Ghi nhận và hiển thị trạng thái kích hoạt rõ ràng trên giao diện Sophos Fusion.'
                ],
                architectureRole:
                  'Tính năng phản ứng thích ứng tại điểm cuối kết nối giữa AI, AUTOMATION & ENGINEERING và Sophos Endpoint/MDR.',
                managementRelevance:
                  'Đặc biệt hữu ích khi tấn công diễn ra ngoài giờ làm việc trước khi đội ngũ vận hành kịp can thiệp thủ công.',
                licensingOrScope:
                  'Tính năng tích hợp sẵn trong Sophos Endpoint (cũng như các gói EDR, XDR, MDR bao gồm Endpoint) — không phải SKU riêng.'
              },
              relatedProductIds: ['sophos-endpoint', 'sophos-edr', 'sophos-mdr'],
              relatedFusionIds: ['ctrl-endpoint', 'aiae-critical-attack-warning', 'aiae-threat-protection']
            },
            {
              id: 'aiae-critical-attack-warning',
              kind: 'item',
              nature: 'capability',
              enName: 'Critical Attack Warning',
              viTitle: 'Cảnh báo tấn công nghiêm trọng diện rộng',
              viBadge: 'Cơ chế cảnh báo hệ thống',
              tierId: 'tier-threat-intel',
              groupId: 'group-ai-automation',
              tierOrder: 3,
              spanRows: 1,
              accentColor: '#007CEB',
              iconKey: 'mdr',
              managementModels: ALL_MODELS,
              officialRef: 'Sophos Endpoint / Sophos Fusion & MDR — Critical Attack Warning',
              shortSummary:
                'Cơ chế phân tích đồng thời các chỉ báo tấn công mức độ nghiêm trọng cao trên nhiều thiết bị đầu cuối và máy chủ, gom thành một cảnh báo tập trung ưu tiên cao nhất trong Sophos Fusion.',
              headline:
                'Nổi bật ngay lập tức các chiến dịch tấn công phối hợp nhiều máy lên trên hàng loạt cảnh báo đơn lẻ thông thường.',
              highlights: [
                'Theo dõi và đối chiếu dấu hiệu tấn công nghiêm trọng diễn ra đồng thời trên nhiều máy trạm hoặc máy chủ.',
                'Hợp nhất hoạt động của kẻ tấn công trên đa thiết bị thành một Critical Attack Warning duy nhất.',
                'Giúp quản trị viên nội bộ và chuyên gia MDR nhận ra ngay cuộc tấn công có hệ thống thay vì xử lý rời rạc từng máy.',
                'Hỗ trợ leo thang ưu tiên nhanh để kích hoạt cô lập và ứng phó diện rộng.'
              ],
              details: {
                overview:
                  'Khi kẻ tấn công đã xâm nhập và bắt đầu di chuyển trên nhiều máy trong mạng, các cảnh báo đơn lẻ dễ bị chìm giữa khối lượng thông báo hằng ngày. Critical Attack Warning tự động nhận diện mẫu hình phối hợp đa thiết bị và đẩy tín hiệu báo động tập trung để đội ngũ phòng thủ hành động tức thời.',
                capabilities: [
                  'Liên kết các dấu hiệu tấn công có độ tin cậy cao xảy ra trên phạm vi nhiều điểm cuối trong cùng tổ chức.',
                  'Hiển thị nổi bật danh sách thiết bị liên quan và ngữ cảnh khởi phát trên bảng điều khiển.',
                  'Phối hợp tự nhiên cùng Adaptive Attack Protection để vừa báo động vừa kìm hãm kẻ tấn công.'
                ],
                architectureRole:
                  'Lớp tổng hợp báo động cấp toàn tổ chức trong AI, AUTOMATION & ENGINEERING, phục vụ cho EDR, XDR và MDR.',
                managementRelevance:
                  'Giúp đội ngũ IT/SOC quy mô gọn không bỏ lỡ dấu hiệu một cuộc tấn công quy mô lớn đang khởi phát.',
                licensingOrScope:
                  'Cơ chế cảnh báo tích hợp sẵn trong hệ sinh thái Sophos Endpoint / Fusion / MDR (không bán tách rời).'
              },
              relatedProductIds: ['sophos-endpoint', 'sophos-edr', 'sophos-mdr', 'sophos-xdr'],
              relatedFusionIds: ['aiae-adaptive-attack-protection', 'aiae-security-analytics', 'secops-xdr']
            },
            {
              id: 'aiae-security-analytics',
              kind: 'item',
              nature: 'capability',
              enName: 'Security Analytics',
              viTitle: 'Phân tích dữ liệu an ninh & chấm điểm rủi ro bằng AI',
              viBadge: 'Năng lực nền tảng tích hợp',
              tierId: 'tier-threat-intel',
              groupId: 'group-ai-automation',
              tierOrder: 3,
              spanRows: 1,
              accentColor: '#007CEB',
              iconKey: 'xdr',
              managementModels: ALL_MODELS,
              officialRef: 'Năng lực phân tích AI/ML, Threat Analysis Center & Secureworks Taegis™ Analytics (không phải SKU riêng)',
              shortSummary:
                'Năng lực phân tích dữ liệu an ninh ứng dụng AI/ML tích hợp trong nền tảng, đối chiếu telemetry đa miền trên Unified Context Lake với hành vi chuẩn và tình báo toàn cầu để xếp hạng ưu tiên rủi ro.',
              headline:
                'Sàng lọc nhiễu, phát hiện bất thường hành vi và hỗ trợ tóm tắt điều tra cho cả Agentic AI lẫn chuyên gia SOC.',
              highlights: [
                'Là năng lực kiến trúc tích hợp sẵn trong XDR, MDR, Next-Gen SIEM và ITDR — không phải một gói SKU bán riêng.',
                'Đánh giá sự kiện theo ngữ cảnh lịch sử, hồ sơ rủi ro người dùng/thiết bị và chỉ báo từ Sophos X-Ops.',
                'Hỗ trợ Agentic AI tự động điều tra và xử lý ~52% vụ việc MDR đủ điều kiện trong ~89 giây.',
                'Cung cấp không gian phân tích (như XDR Threat Analysis Center) và trợ lý AI tóm tắt chuỗi sự kiện.'
              ],
              details: {
                overview:
                  'Security Analytics biến hàng tỷ bản ghi telemetry trong Unified Context Lake thành những vụ việc có ý nghĩa và thứ tự ưu tiên rõ ràng. Nhờ sự kết hợp giữa thuật toán phân tích hành vi của Sophos AI và công nghệ Secureworks Taegis™, đội ngũ bảo mật nhanh chóng tách bạch được bất thường thực sự khỏi hoạt động quản trị bình thường.',
                capabilities: [
                  'Chấm điểm mức độ nghiêm trọng của phát hiện và gom nhóm sự kiện liên quan nhằm giảm quá tải cảnh báo (Alert Fatigue).',
                  'Cung cấp AI risk scoring hằng ngày cho danh tính (ITDR) và tổng hợp rủi ro quản trị cho CISO Advantage.',
                  'Hỗ trợ tìm kiếm ngôn ngữ tự nhiên và đề xuất truy vấn săn tìm mối đe dọa.'
                ],
                architectureRole:
                  'Nền tảng phân tích lõi trong AI, AUTOMATION & ENGINEERING đọc dữ liệu trực tiếp từ Unified Context Lake để phục vụ Tầng 1 và Tầng 2.',
                managementRelevance:
                  'Giúp chuyên viên SOC ở mọi cấp độ điều tra nhanh và chính xác hơn.',
                licensingOrScope:
                  'Năng lực kiến trúc tích hợp sẵn trong Sophos XDR, MDR, Next-Gen SIEM, ITDR và nền tảng Sophos Fusion — không có SKU độc lập.'
              },
              relatedProductIds: ['sophos-xdr', 'sophos-mdr', 'sophos-next-gen-siem', 'sophos-ai-defense'],
              relatedFusionIds: ['aiae-detection-logic', 'tier-unified-context-lake', 'foundation-ai-native']
            },
            {
              id: 'aiae-detection-logic',
              kind: 'item',
              nature: 'capability',
              enName: 'Detection Logic',
              viTitle: 'Hệ thống luật & logic phát hiện hành vi tấn công',
              viBadge: 'Năng lực nền tảng tích hợp',
              tierId: 'tier-threat-intel',
              groupId: 'group-ai-automation',
              tierOrder: 3,
              spanRows: 1,
              accentColor: '#007CEB',
              iconKey: 'edr',
              managementModels: ALL_MODELS,
              officialRef: 'Năng lực quy tắc phát hiện MITRE ATT&CK, Detector Explorer & X-Ops Detection Engineering (không phải SKU riêng)',
              shortSummary:
                'Tập hợp các quy tắc hành vi, truy vấn tương quan và bộ phát hiện ánh xạ khung MITRE ATT&CK do đội ngũ Sophos X-Ops duy trì và tinh chỉnh liên tục để nhận diện kỹ thuật lẩn tránh.',
              headline:
                'Bắt kịp các kỹ thuật tấn công fileless và lạm dụng công cụ hợp pháp mà vẫn kiểm soát chặt cảnh báo giả.',
              highlights: [
                'Là năng lực kỹ thuật phát hiện tích hợp sẵn trong hệ sinh thái sản phẩm — không phải một gói SKU bán riêng.',
                'Ánh xạ chặt chẽ vào các chiến thuật và kỹ thuật trong khung MITRE ATT&CK (từ đầu cuối, mạng đến danh tính và cloud).',
                'Liên tục được SophosLabs/X-Ops cập nhật dựa trên phân tích mã độc và pháp chứng sự cố thực tế.',
                'Cho phép đội ngũ SOC kiểm tra, đối chiếu minh bạch bộ phát hiện (qua các công cụ như Detector Explorer) và tùy chỉnh quy tắc phù hợp môi trường.'
              ],
              details: {
                overview:
                  'Detection Logic quyết định độ nhạy và độ chính xác của hệ thống giám sát khi kẻ tấn công không dùng mã độc quen thuộc mà lợi dụng PowerShell, WMI, tài khoản bị đánh cắp hoặc phiên trình duyệt hợp lệ. Mọi bộ phát hiện đều đi kèm điểm rủi ro, thực thể liên quan và bằng chứng hỗ trợ.',
                capabilities: [
                  'Phát hiện chuỗi hành vi đa miền thay vì chỉ kiểm tra từng tệp hoặc từng gói tin đơn lẻ.',
                  'Tinh chỉnh liên tục để phân biệt thao tác bảo trì hợp lệ của IT với hành vi dò quét, leo thang đặc quyền của tin tặc.',
                  'Cập nhật tự động qua đám mây Sophos Fusion mà không đòi hỏi khách hàng viết lại quy tắc từ đầu.'
                ],
                architectureRole:
                  'Lớp quy tắc đưa tri thức từ SOPHOS X-OPS thành phát hiện cụ thể cho EDR, XDR, NDR, ITDR và MDR.',
                managementRelevance:
                  'Đảm bảo năng lực phát hiện luôn theo kịp biến động chiến thuật mới của tin tặc mà không gây quá tải bảo trì.',
                licensingOrScope:
                  'Năng lực nền tảng tích hợp sẵn trong Sophos EDR, XDR, NDR, ITDR, Next-Gen SIEM và MDR — không bán tách rời.'
              },
              relatedProductIds: ['sophos-xdr', 'sophos-edr', 'sophos-ndr', 'sophos-itdr'],
              relatedFusionIds: ['aiae-security-analytics', 'xops-breach-forensics', 'aiae-threat-protection']
            },
            {
              id: 'aiae-threat-protection',
              kind: 'item',
              nature: 'capability',
              enName: 'Threat Protection',
              viTitle: 'Công nghệ ngăn chặn mối đe dọa đa lớp theo thời gian thực',
              viBadge: 'Năng lực nền tảng tích hợp',
              tierId: 'tier-threat-intel',
              groupId: 'group-ai-automation',
              tierOrder: 3,
              spanRows: 1,
              accentColor: '#007CEB',
              iconKey: 'firewall',
              managementModels: ALL_MODELS,
              officialRef: 'Năng lực bảo vệ lõi (Deep Learning AI, CryptoGuard, Exploit Prevention, Sandbox, Zero-Day Protection — không phải SKU riêng)',
              shortSummary:
                'Tập hợp các cơ chế phòng ngừa đa lớp (Deep Learning AI, chống ransomware CryptoGuard, chống khai thác lỗ hổng, Sandbox, lọc web/URL) ngăn chặn mối đe dọa trước khi gây thiệt hại.',
              headline:
                'Chặn đứng phần lớn mã độc, ransomware và lừa đảo ngay từ bước phòng ngừa tự động tại các điểm kiểm soát.',
              highlights: [
                'Là năng lực phòng ngừa cốt lõi tích hợp sẵn bên trong Endpoint, Firewall, Email và Workspace Protection — không phải SKU tách rời.',
                'Kết hợp Deep Learning AI nhận diện mã độc chưa biết với CryptoGuard ngăn mã hóa và khôi phục tệp tức thì.',
                'Bao gồm Exploit Prevention, WipeGuard, kiểm tra gói tin sâu TLS 1.3, Sandbox tệp đính kèm và kiểm tra URL lúc nhấp.',
                'Phối hợp song song cùng Detection Logic để vừa chặn tự động những mối nguy rõ ràng vừa theo dõi hành vi tinh vi.'
              ],
              details: {
                overview:
                  'Threat Protection đại diện cho toàn bộ nền tảng kỹ thuật ngăn chặn chủ động được nhúng vào các điểm kiểm soát (Control Points) của Sophos Fusion. Mục tiêu của lớp này là giảm thiểu tối đa số sự cố lọt qua vòng ngoài để đội ngũ SOC và MDR tập trung nguồn lực vào các cuộc tấn công phức tạp nhất.',
                capabilities: [
                  'Ngăn chặn mã độc, ransomware, mã độc fileless, tấn công khai thác trình duyệt/ứng dụng văn phòng theo thời gian thực.',
                  'Lọc lưu lượng độc hại, IPS/WAF ở biên mạng và chặn phishing/BEC/Quishing trên email và trình duyệt.',
                  'Gửi toàn bộ tín hiệu chặn và ngữ cảnh liên quan vào Unified Context Lake để phục vụ truy vết nguồn gốc.'
                ],
                architectureRole:
                  'Cơ chế ngăn chặn cốt lõi cung cấp sức mạnh phòng thủ cho Tầng 2 (CONTROLS), được cập nhật liên tục từ Malware Analysis.',
                managementRelevance:
                  'Giúp mọi doanh nghiệp — dù tự vận hành hay dùng dịch vụ — luôn có lớp bảo vệ tự động ở tuyến đầu.',
                licensingOrScope:
                  'Năng lực kỹ thuật tích hợp sẵn trong các giải pháp phòng thủ Sophos (Endpoint, Firewall, Email, Workspace Protection) — không phải sản phẩm riêng.'
              },
              relatedProductIds: ['sophos-endpoint', 'sophos-firewall', 'sophos-email', 'sophos-workspace-protection'],
              relatedFusionIds: ['xops-malware-analysis', 'aiae-adaptive-attack-protection', 'group-controls']
            }
          ]
        }
      ]
    },
    {
      id: 'tier-unified-context-lake',
      kind: 'tier',
      nature: 'architecture',
      enName: 'UNIFIED CONTEXT LAKE',
      viTitle: 'Tầng 4: Kho dữ liệu ngữ cảnh hợp nhất (Unified Context Lake)',
      viBadge: 'Tầng dữ liệu hợp nhất',
      tierId: 'tier-unified-context-lake',
      groupId: null,
      tierOrder: 4,
      layout: 'full-band',
      accentColor: '#0D9488',
      iconKey: 'next-gen-siem',
      managementModels: ALL_MODELS,
      officialRef: 'Unified Context Lake (Sophos Data Lake + Secureworks Taegis™ Data Layer)',
      shortSummary:
        'Lớp dữ liệu thời gian thực hợp nhất của Sophos Fusion, kết hợp công nghệ Sophos Data Lake và Secureworks Taegis™ để chuẩn hóa telemetry từ toàn bộ công cụ Sophos và 500+ nguồn bên thứ ba.',
      headline:
        'Xóa bỏ tình trạng dữ liệu phân mảnh (data silos), cung cấp một nguồn sự thật chung cho AI, SecOps và lưu trữ tuân thủ.',
      highlights: [
        'Tiếp nhận telemetry thời gian thực từ Endpoint, Firewall, NDR, Email, Identity, Cloud và hơn 500 tích hợp bên thứ ba.',
        'Chuẩn hóa dữ liệu kèm ngữ cảnh người dùng, thiết bị và tài sản để tương quan nhanh không cần chờ tổng hợp chậm.',
        'Hỗ trợ 90 ngày lưu trữ mặc định trong MDR, 13 tháng tiêu chuẩn trên Next-Gen SIEM và mở rộng 3, 5, 7 hoặc 10 năm.',
        'Tính phí dễ dự toán theo User và Server (qua XDR/MDR/Next-Gen SIEM), tránh phát sinh phí theo dung lượng GB/ngày.'
      ],
      details: {
        overview:
          'UNIFIED CONTEXT LAKE đóng vai trò nền dữ liệu cho toàn bộ kiến trúc Sophos Fusion. Thay vì mỗi công cụ bảo mật lưu giữ log rời rạc khó đối chiếu, mọi tín hiệu được hợp nhất về một kho dữ liệu chung giúp Agentic AI và chuyên gia phân tích nhìn thấy trọn vẹn bức tranh tấn công.',
        capabilities: [
          'Lưu trữ và truy vấn tốc độ cao phục vụ săn tìm mối đe dọa XDR/MDR lẫn điều tra pháp chứng lịch sử.',
          'Đáp ứng nhu cầu lưu log kiểm toán dài hạn cho các tiêu chuẩn như ISO 27001, PCI-DSS, SOC 2, HIPAA thông qua Next-Gen SIEM.',
          'Cung cấp nhiên liệu dữ liệu chuẩn hóa cho Security Analytics, Detection Logic và Synchronized Security™.'
        ],
        architectureRole:
          'Tầng 4 nằm ngay trên nền tảng AI-NATIVE DEFENSE SYSTEM, kết nối mọi dữ liệu từ Tầng 2 để nuôi dưỡng Tầng 3 và Tầng 1.',
        managementRelevance:
          'Giúp giảm chi phí tích hợp, vận hành lưu trữ log cho khách hàng tự quản trị và nâng cao tốc độ điều tra cho đối tác/MDR.',
        licensingOrScope:
          'Là tầng dữ liệu kiến trúc của Sophos Fusion; phạm vi dữ liệu và thời gian lưu trữ đi kèm theo các gói Sophos XDR, Sophos MDR / MDR Plus và mở rộng dài hạn qua Sophos Next-Gen SIEM.'
      },
      relatedProductIds: ['sophos-xdr', 'sophos-next-gen-siem', 'sophos-mdr', 'sophos-ndr'],
      relatedFusionIds: ['int-third-party', 'secops-xdr', 'secops-siem', 'foundation-ai-native'],
      childIds: [],
      groups: []
    }
  ];

  var foundation = {
    id: 'foundation-ai-native',
    kind: 'foundation',
    nature: 'architecture',
    enName: 'AI-NATIVE DEFENSE SYSTEM',
    viTitle: 'Hệ thống phòng thủ AI-native',
    viBadge: 'Nền tảng kiến trúc cốt lõi',
    tierId: null,
    groupId: null,
    tierOrder: 5,
    accentColor: '#005BC8',
    iconKey: 'ai-defense',
    managementModels: ALL_MODELS,
    officialRef: 'Sophos Fusion — AI-Native Defense System (Agentic AI + Synchronized Security™ + Unified Context Lake + Compounding Intelligence)',
    shortSummary:
      'Triết lý kiến trúc nền tảng của Sophos Fusion: xây dựng AI-native ngay từ lõi với Agentic AI, Synchronized Security™, kho dữ liệu hợp nhất và trí tuệ cộng hưởng từ 625.000+ tổ chức dưới sự kiểm soát của chuyên gia.',
    headline:
      'Không chỉ gắn thêm AI ở bề mặt — toàn bộ hệ thống Sophos Fusion được thiết kế AI-native từ lõi cho phòng thủ tốc độ máy có chuyên gia giám sát.',
    highlights: [
      '4 trụ cột kiến trúc: Agentic AI (Fusion AI), Synchronized Security™, Shared Data Layer (Unified Context Lake) và Compounding Intelligence.',
      'Kế thừa dữ liệu thực chiến từ hơn 625.000 tổ chức được bảo vệ toàn cầu kết hợp công nghệ Secureworks Taegis™.',
      'Agentic AI tự động điều tra và xử lý ~52% vụ việc MDR đủ điều kiện trong ~89 giây trung bình.',
      'Giữ vững nguyên tắc Human-in-the-loop / Human-on-the-loop để chuyên gia kiểm soát ranh giới an toàn và quyết định trọng yếu.'
    ],
    details: {
      overview:
        'AI-NATIVE DEFENSE SYSTEM là nền móng nâng đỡ toàn bộ 4 tầng của Sophos Fusion. Khác với cách ghép nối rời rạc các công cụ truyền thống rồi mới bổ sung chatbot AI, Sophos Fusion kết hợp từ gốc kho dữ liệu Unified Context Lake, khả năng đồng bộ Security Heartbeat™ và Agentic AI phối hợp cùng đội ngũ chuyên gia SOC.',
      capabilities: [
        'Trí tuệ cộng hưởng (Compounding Intelligence): mỗi mối đe dọa được ngăn chặn tại một nơi giúp củng cố phòng thủ cho toàn bộ hệ sinh thái.',
        'Tăng tốc phát hiện, sàng lọc nhiễu và điều tra sự cố ở tốc độ máy trong khi vẫn bảo đảm khả năng giải trình.',
        'Hỗ trợ linh hoạt cả 3 mô hình vận hành: Managed by Customers, Managed by Partners và Managed by Sophos.'
      ],
      architectureRole:
        'Nền tảng đáy của sơ đồ SOPHOS FUSION, gắn kết Unified Context Lake, Threat Intelligence, Threat Prevention & Controls và Services thành một hệ thống thống nhất.',
      managementRelevance:
        'Định hướng giá trị dài hạn cho lãnh đạo CNTT và đối tác: đầu tư một nền tảng mở, càng vận hành càng thông minh hơn.',
      licensingOrScope:
        'Triết lý kiến trúc chung của toàn nền tảng Sophos Fusion (fusion.sophos.com), không phải một sản phẩm đơn lẻ tách riêng.'
    },
    relatedProductIds: ['sophos-mdr', 'sophos-xdr', 'sophos-endpoint', 'sophos-ciso-advantage'],
    relatedFusionIds: ['tier-unified-context-lake', 'group-ai-automation', 'model-sophos']
  };

  function formatManagementModelText(modelIds) {
    if (!Array.isArray(modelIds) || !modelIds.length) {
      return 'Khách hàng · Đối tác · Sophos';
    }
    var labels = [];
    if (modelIds.indexOf('model-customers') !== -1) labels.push('Khách hàng');
    if (modelIds.indexOf('model-partners') !== -1) labels.push('Đối tác');
    if (modelIds.indexOf('model-sophos') !== -1) labels.push('Sophos 24/7');
    return labels.join(' · ');
  }

  var VISUAL_PITCH_BY_ID = {
    'srv-incident-response': {
      layout: 'visual-bento',
      badgeLabel: 'Dịch vụ DFIR khẩn cấp',
      coreSectionLabel: 'Phạm vi ứng phó sự cố (IR)',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Ứng phó khẩn cấp 24/7', 'Cô lập ransomware', 'Điều tra số (DFIR)', 'Truy vết nguyên nhân gốc'],
      standoutTiles: [
        { icon: 'clock', title: 'Phản ứng khẩn cấp 24/7', sub: 'Chuyên gia DFIR vào cuộc ngay khi có sự cố' },
        { icon: 'lock', title: 'Chặn lây lan tức thì', sub: 'Cô lập thiết bị & khóa tài khoản bị xâm nhập' },
        { icon: 'edr', title: 'Điều tra nguyên nhân gốc', sub: 'Xác định điểm xâm nhập & ngăn tái diễn' },
        { icon: 'shield', title: 'Bao gồm trong MDR Plus', sub: 'Hoặc thuê theo gói khẩn cấp cố định' }
      ],
      pricingSummary: 'Theo gói Retainer/khẩn cấp (45 ngày) hoặc đi kèm sẵn trong Sophos MDR Plus.'
    },
    'srv-professional-services': {
      layout: 'visual-bento',
      badgeLabel: 'Dịch vụ triển khai chuẩn hãng',
      coreSectionLabel: 'Phạm vi Professional Services',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Thiết kế kiến trúc', 'Triển khai & Di chuyển', 'Tối ưu chính sách', 'Kỹ sư chuyên trách'],
      standoutTiles: [
        { icon: 'advisory', title: 'Triển khai chuẩn hãng', sub: 'Áp dụng đúng Best Practice Sophos ngay từ đầu' },
        { icon: 'firewall', title: 'Di chuyển an toàn', sub: 'Chuyển đổi từ hãng cũ hạn chế gián đoạn' },
        { icon: 'ciso-advantage', title: 'Tối ưu cấu hình', sub: 'Rà soát chính sách & giảm cảnh báo nhiễu' },
        { icon: 'managed-risk', title: 'Chuyển giao vận hành', sub: 'Đào tạo đội ngũ IT nội bộ tự tin sử dụng' }
      ],
      pricingSummary: 'Theo gói dịch vụ dự án (SOW) hoặc kỹ sư chuyên trách (TAM) theo năm.'
    },
    'srv-penetration-testing': {
      layout: 'visual-bento',
      badgeLabel: 'Advisory · Kiểm thử xâm nhập',
      coreSectionLabel: 'Phạm vi Penetration Testing',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Web & API', 'Mạng biên & Nội bộ', 'Cloud & Mobile', 'Báo cáo khắc phục'],
      standoutTiles: [
        { icon: 'radar', title: 'Giả lập tấn công thực tế', sub: 'Tìm chuỗi lỗ hổng mà công cụ quét tự động bỏ sót' },
        { icon: 'clock', title: 'Kiểm tra trước Go-Live', sub: 'Rà soát ứng dụng mới & đáp ứng PCI-DSS/ISO' },
        { icon: 'advisory', title: 'Hướng dẫn vá chi tiết', sub: 'Báo cáo kỹ thuật rõ ràng cho đội phát triển & IT' },
        { icon: 'rollback', title: 'Kiểm thử lại (Retest)', sub: 'Xác nhận lỗ hổng đã được khắc phục triệt để' }
      ],
      pricingSummary: 'Theo phạm vi mục tiêu (IP, ứng dụng Web/API, hệ thống) và chu kỳ kiểm thử.'
    },
    'srv-security-assessments': {
      layout: 'visual-bento',
      badgeLabel: 'Advisory · Đánh giá an ninh',
      coreSectionLabel: 'Phạm vi Security Assessments',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Rà soát AD / Entra ID', 'Đánh giá Cloud & M365', 'Compromise Assessment', 'Lộ trình cải thiện'],
      standoutTiles: [
        { icon: 'mdr', title: 'Tìm dấu vết ẩn mình', sub: 'Phát hiện sớm kẻ tấn công đã xâm nhập từ trước' },
        { icon: 'itdr', title: 'Soát đặc quyền & AD', sub: 'Chỉ ra sai cấu hình tài khoản dễ bị leo thang' },
        { icon: 'cloud', title: 'Đánh giá đa môi trường', sub: 'Kiểm tra đồng bộ On-prem, M365 & Public Cloud' },
        { icon: 'chart', title: 'Lộ trình ưu tiên rõ', sub: 'Xếp hạng hạng mục cần xử lý theo mức độ rủi ro' }
      ],
      pricingSummary: 'Theo gói đánh giá chuyên sâu (AD, M365, Cloud hoặc Compromise Assessment).'
    },
    'srv-red-team-exercises': {
      layout: 'visual-bento',
      badgeLabel: 'Advisory · Diễn tập đối kháng',
      coreSectionLabel: 'Phạm vi Red Team Exercises',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Mô phỏng APT', 'Tấn công đa kênh', 'Kiểm chứng SOC', 'Phối hợp Purple Team'],
      standoutTiles: [
        { icon: 'radar', title: 'Mô phỏng tin tặc thực', sub: 'Kết hợp kỹ thuật xã hội, mạng biên và nội bộ' },
        { icon: 'shield', title: 'Kiểm chứng năng lực SOC', sub: 'Đo tốc độ phát hiện và phản ứng thực tế của đội ngũ' },
        { icon: 'sparkles', title: 'Phối hợp Purple Team', sub: 'Bổ sung luật phát hiện ngay sau từng kịch bản' },
        { icon: 'chart', title: 'Báo cáo cấp lãnh đạo', sub: 'Chứng minh hiệu quả đầu tư an toàn thông tin' }
      ],
      pricingSummary: 'Theo phạm vi kịch bản diễn tập đối kháng (Red Team / Purple Team).'
    },
    'srv-incident-readiness': {
      layout: 'visual-bento',
      badgeLabel: 'Advisory · Sẵn sàng ứng phó',
      coreSectionLabel: 'Phạm vi Incident Readiness',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Diễn tập Tabletop', 'Rà soát Playbook IR', 'Phân vai xử lý', 'Đáp ứng kiểm toán'],
      standoutTiles: [
        { icon: 'advisory', title: 'Diễn tập Ban lãnh đạo', sub: 'Thực hành xử lý khủng hoảng ransomware & truyền thông' },
        { icon: 'ciso-advantage', title: 'Chuẩn hóa Playbook IR', sub: 'Rà soát lỗ hổng quy trình liên lạc và cô lập' },
        { icon: 'clock', title: 'Rút ngắn thời gian xử lý', sub: 'Giảm lúng túng giữa IT, Pháp chế và Ban giám đốc' },
        { icon: 'chart', title: 'Chứng cứ tuân thủ', sub: 'Đáp ứng yêu cầu diễn tập định kỳ của kiểm toán' }
      ],
      pricingSummary: 'Theo gói diễn tập Tabletop & tư vấn xây dựng quy trình ứng phó sự cố.'
    },
    'ctrl-cloud': {
      layout: 'visual-bento',
      badgeLabel: 'Bảo mật hạ tầng đa đám mây',
      coreSectionLabel: 'Phạm vi bảo vệ Cloud',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['AWS · Azure · GCP', 'Cloud Workload Server', 'Virtual Firewall', 'Log đa đám mây'],
      standoutTiles: [
        { icon: 'server', title: 'Bảo vệ Cloud Workload', sub: "Chống ransomware & khai thác trên Linux/Windows Server" },
        { icon: 'firewall', title: 'Firewall ảo đa Cloud', sub: 'Kiểm soát lưu lượng VPC/VNet đồng bộ với trụ sở' },
        { icon: 'xdr', title: 'Tương quan XDR / MDR', sub: 'Nạp log AWS, Azure, GCP về Unified Context Lake' },
        { icon: 'cloud', title: 'Quản trị thống nhất', sub: 'Theo dõi hạ tầng On-prem & Cloud trên Sophos Fusion' }
      ],
      pricingSummary: 'Triển khai qua Sophos Server/XDR/MDR và Sophos Firewall Cloud (BYOL hoặc Marketplace).'
    },
    'int-third-party': {
      layout: 'visual-bento',
      badgeLabel: 'Hệ sinh thái mở đa hãng',
      coreSectionLabel: 'Nguồn dữ liệu kết nối sẵn',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      kpiStrip: [
        { value: '500+', label: 'Tích hợp sẵn' },
        { value: 'Đa hãng', label: 'Mở rộng linh hoạt' },
        { value: '90 ngày', label: 'Context Lake' }
      ],
      coreChips: ['Firewall bên thứ ba', 'AWS / Azure / GCP', 'Okta / Entra ID', 'Email & Endpoint hãng khác'],
      standoutTiles: [
        { icon: 'plug', title: 'Tận dụng hạ tầng sẵn có', sub: 'Không bắt buộc thay mới tường lửa hay thiết bị cũ' },
        { icon: 'xdr', title: 'Tương quan chéo đa hãng', sub: 'Gom cảnh báo đa nguồn vào một vụ việc duy nhất' },
        { icon: 'sparkles', title: 'Chuẩn hóa tự động', sub: 'Giảm công sức tích hợp và viết bộ phân tích log' },
        { icon: 'next-gen-siem', title: 'Nền tảng cho XDR/MDR', sub: 'Kèm sẵn trong Sophos XDR, MDR và Next-Gen SIEM' }
      ],
      pricingSummary: 'Bao gồm sẵn trong Sophos XDR, Sophos MDR và mở rộng lưu trữ dài hạn với Next-Gen SIEM.'
    },
    'secops-soar': {
      layout: 'visual-bento',
      badgeLabel: 'Tích hợp sẵn trong XDR & MDR',
      coreSectionLabel: 'Tự động hóa phản ứng (SOAR)',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Playbook tự động', 'Cô lập Endpoint', 'Khóa AD / Entra ID', 'Chặn IP trên Firewall'],
      standoutTiles: [
        { icon: 'ciso-advantage', title: 'Phản ứng đồng thời đa lớp', sub: 'Thực thi lệnh chặn xuyên suốt Endpoint, Identity & Mạng' },
        { icon: 'xdr', title: 'Tích hợp sẵn XDR / MDR', sub: 'Không cần mua hay vận hành công cụ SOAR rời rạc' },
        { icon: 'clock', title: 'Giảm thao tác thủ công', sub: 'Rút ngắn thời gian phản ứng cho đội SOC nội bộ' },
        { icon: 'shield', title: 'Kiểm soát duyệt linh hoạt', sub: 'Tùy chọn tự động hoàn toàn hoặc duyệt trước khi chạy' }
      ],
      pricingSummary: 'Tích hợp sẵn trong Sophos XDR và Sophos MDR, không phát sinh license SOAR riêng.'
    },
    'xops-adversary-tracking': {
      layout: 'visual-bento',
      badgeLabel: 'Sophos X-Ops · Tình báo tin tặc',
      coreSectionLabel: 'Năng lực theo dõi nhóm tấn công',
      standoutSectionLabel: 'Giá trị mang lại cho hệ thống',
      coreChips: ['Nhóm Ransomware', 'Hồ sơ TTP', 'MITRE ATT&CK', 'Hạ tầng C2'],
      standoutTiles: [
        { icon: 'radar', title: 'Theo dõi nhóm tin tặc', sub: 'Cập nhật liên tục thủ đoạn của các băng nhóm ransomware' },
        { icon: 'shield', title: 'Chặn sớm hạ tầng C2', sub: 'Cập nhật tên miền, IP điều khiển trực tiếp xuống Firewall' },
        { icon: 'edr', title: 'Bám sát chuỗi TTP', sub: 'Nhận diện sớm leo thang đặc quyền & lây lan ngang' },
        { icon: 'globe', title: 'Dữ liệu từ 625.000+ tổ chức', sub: 'Phát hiện 1 nơi, cập nhật bảo vệ cho toàn hệ thống' }
      ],
      pricingSummary: 'Tích hợp tự động vào toàn bộ sản phẩm và dịch vụ Sophos Fusion (không tính phí riêng).'
    },
    'xops-threat-research': {
      layout: 'visual-bento',
      badgeLabel: 'Sophos X-Ops · Nghiên cứu chuyên sâu',
      coreSectionLabel: 'Phạm vi nghiên cứu mối đe dọa',
      standoutSectionLabel: 'Giá trị mang lại cho hệ thống',
      coreChips: ['Lỗ hổng Zero-Day', 'Chiến dịch mới', 'State of Ransomware', 'Khuyến nghị phòng thủ'],
      standoutTiles: [
        { icon: 'sparkles', title: 'Nghiên cứu kỹ thuật mới', sub: 'Phân tích sớm các phương thức né tránh phòng thủ mới' },
        { icon: 'radar', title: 'Cảnh báo lỗ hổng nóng', sub: 'Hướng dẫn vá & biện pháp giảm thiểu ngay khi CVE bùng phát' },
        { icon: 'shield', title: 'Chuyển hóa thành luật chặn', sub: 'Đưa kết quả nghiên cứu thành luật phát hiện tức thì' },
        { icon: 'advisory', title: 'Báo cáo uy tín toàn cầu', sub: 'Cung cấp số liệu tham chiếu tin cậy cho CIO & CISO' }
      ],
      pricingSummary: 'Tích hợp tự động qua cập nhật tình báo trên nền tảng Sophos Fusion.'
    },
    'xops-breach-forensics': {
      layout: 'visual-bento',
      badgeLabel: 'Sophos X-Ops · Pháp chứng số',
      coreSectionLabel: 'Năng lực điều tra hậu sự cố',
      standoutSectionLabel: 'Giá trị mang lại cho hệ thống',
      coreChips: ['Tái dựng chuỗi tấn công', 'Bằng chứng số', 'Điểm xâm nhập đầu', 'Củng cố phòng thủ'],
      standoutTiles: [
        { icon: 'edr', title: 'Tái dựng toàn bộ vụ việc', sub: 'Làm rõ thời điểm, phạm vi và dữ liệu bị tác động' },
        { icon: 'radar', title: 'Tìm đúng điểm xâm nhập', sub: 'Khắc phục tận gốc lỗ hổng để ngăn tin tặc quay lại' },
        { icon: 'advisory', title: 'Phục vụ báo cáo pháp lý', sub: 'Hồ sơ minh bạch cho kiểm toán & cơ quan quản lý' },
        { icon: 'mdr', title: 'Bồi đắp tri thức MDR', sub: 'Kinh nghiệm từ các ca thực tế nâng chất lượng săn tìm 24/7' }
      ],
      pricingSummary: 'Khai thác trực tiếp trong các ca Sophos MDR Plus và dịch vụ Incident Response.'
    },
    'xops-malware-analysis': {
      layout: 'visual-bento',
      badgeLabel: 'Sophos X-Ops · Phân tích mã độc',
      coreSectionLabel: 'Quy trình xử lý mẫu mã độc',
      standoutSectionLabel: 'Giá trị mang lại cho hệ thống',
      coreChips: ['Dịch ngược mã độc', 'Phân tích hành vi', 'Huấn luyện AI Model', 'Cập nhật thời gian thực'],
      standoutTiles: [
        { icon: 'cpu', title: 'Phân tích biến thể mới', sub: 'Giải mã hành vi ransomware, infostealer và mã độc fileless' },
        { icon: 'sparkles', title: 'Huấn luyện Deep Learning', sub: 'Nâng độ chính xác nhận diện mã độc chưa từng xuất hiện' },
        { icon: 'rollback', title: 'Cập nhật tức thì', sub: 'Đẩy mẫu chặn nhanh xuống Endpoint, Firewall và Email' },
        { icon: 'shield', title: 'Giảm cảnh báo giả', sub: 'Cân bằng giữa khả năng chặn triệt để và độ ổn định vận hành' }
      ],
      pricingSummary: 'Tích hợp mặc định vào toàn bộ động cơ bảo vệ Endpoint, Firewall và Email của Sophos.'
    },
    'xops-industry-collaboration': {
      layout: 'visual-bento',
      badgeLabel: 'Sophos X-Ops · Liên minh ngành',
      coreSectionLabel: 'Hợp tác tình báo an ninh',
      standoutSectionLabel: 'Giá trị mang lại cho hệ thống',
      coreChips: ['Liên minh ATTT', 'Chia sẻ IoC', 'Cơ quan thực thi', 'Cộng đồng nghiên cứu'],
      standoutTiles: [
        { icon: 'globe', title: 'Mạng lưới tình báo rộng', sub: 'Trao đổi dấu hiệu tấn công với đối tác an ninh toàn cầu' },
        { icon: 'radar', title: 'Cảnh báo chiến dịch sớm', sub: 'Nhận diện sớm đợt tấn công nhắm theo từng ngành nghề' },
        { icon: 'shield', title: 'Phối hợp triệt phá C2', sub: 'Góp phần vô hiệu hóa hạ tầng phát tán mã độc diện rộng' },
        { icon: 'clock', title: 'Tăng tốc độ cập nhật', sub: 'Rút ngắn độ trễ từ lúc phát hiện đến lúc chặn toàn cầu' }
      ],
      pricingSummary: 'Giá trị tình báo nền tảng tích hợp sẵn trong hệ sinh thái Sophos Fusion.'
    },
    'aiae-adaptive-attack-protection': {
      layout: 'visual-bento',
      badgeLabel: 'Tự động hóa phòng thủ thiết bị',
      coreSectionLabel: 'Cơ chế Adaptive Attack Protection',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Chống thao tác trực tiếp', 'Tự siết chính sách', 'Chặn công cụ lạm dụng', 'Tích hợp Endpoint / EDR'],
      standoutTiles: [
        { icon: 'radar', title: 'Nhận diện kẻ tấn công', sub: 'Phát hiện hành vi điều khiển trực tiếp (hands-on-keyboard)' },
        { icon: 'shield', title: 'Tự nâng mức chặn tức thì', sub: 'Kích hoạt chế độ phòng thủ siết chặt không cần chờ IT' },
        { icon: 'clock', title: 'Tạo thời gian cho đội SOC', sub: 'Ngăn tin tặc tắt bảo mật hoặc chạy mã hóa hàng loạt' },
        { icon: 'rollback', title: 'Tự khôi phục an toàn', sub: 'Trả thiết bị về trạng thái bình thường sau khi xử lý xong' }
      ],
      pricingSummary: 'Tích hợp sẵn từ gói Sophos Endpoint, EDR, XDR và MDR (không tính phí thêm).'
    },
    'aiae-critical-attack-warning': {
      layout: 'visual-bento',
      badgeLabel: 'Cảnh báo sớm nguy cơ diện rộng',
      coreSectionLabel: 'Cơ chế Critical Attack Warning',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Tín hiệu nguy cấp', 'Cảnh báo đa tầng', 'Ưu tiên xử lý ngay', 'Tích hợp Fusion'],
      standoutTiles: [
        { icon: 'radar', title: 'Phát hiện sớm tấn công lớn', sub: 'Nhận diện chuỗi hành vi tiền ransomware đang manh nha' },
        { icon: 'heartbeat', title: 'Cảnh báo nổi bật tức thì', sub: 'Đẩy thông báo khẩn trực tiếp trên Sophos Fusion' },
        { icon: 'advisory', title: 'Hướng dẫn chặn rõ ràng', sub: 'Gợi ý bước cô lập cụ thể cho đội ngũ IT vận hành' },
        { icon: 'shield', title: 'Giảm nguy cơ lây lan', sub: 'Can thiệp trước khi sự cố lan rộng toàn doanh nghiệp' }
      ],
      pricingSummary: 'Tích hợp sẵn trên Sophos Endpoint, EDR, XDR và Sophos MDR.'
    },
    'aiae-security-analytics': {
      layout: 'visual-bento',
      badgeLabel: 'Phân tích dữ liệu an ninh AI',
      coreSectionLabel: 'Năng lực Security Analytics',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Phân tích hành vi', 'Chấm điểm rủi ro AI', 'Tương quan đa miền', 'Unified Context Lake'],
      standoutTiles: [
        { icon: 'sparkles', title: 'Lọc nhiễu cảnh báo', sub: 'Giảm mạnh tình trạng quá tải cảnh báo (Alert Fatigue)' },
        { icon: 'chart', title: 'Xếp hạng vụ việc ưu tiên', sub: 'Tập trung nguồn lực SOC vào mối đe dọa thực sự nghiêm trọng' },
        { icon: 'xdr', title: 'Nhận diện bất thường tinh vi', sub: 'Kết nối tín hiệu rời rạc giữa Identity, Mạng và Máy trạm' },
        { icon: 'clock', title: 'Tăng hiệu suất điều tra', sub: 'Rút ngắn thời gian phân tích sự cố từ hàng giờ xuống vài phút' }
      ],
      pricingSummary: 'Tích hợp trong lớp phân tích của Sophos XDR, MDR, ITDR và Next-Gen SIEM.'
    },
    'aiae-detection-logic': {
      layout: 'visual-bento',
      badgeLabel: 'Hệ thống luật phát hiện chuẩn hóa',
      coreSectionLabel: 'Cấu trúc Detection Logic',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Ánh xạ MITRE ATT&CK', 'Phát hiện hành vi', 'Kiểm chứng bởi X-Ops', 'Cập nhật tự động'],
      standoutTiles: [
        { icon: 'advisory', title: 'Chuẩn hóa luật đa nguồn', sub: 'Áp dụng nhất quán trên cả nguồn Sophos & bên thứ ba' },
        { icon: 'terminal', title: 'Bắt sớm Living-off-the-Land', sub: 'Phát hiện lạm dụng PowerShell, WMI và công cụ hệ thống' },
        { icon: 'shield', title: 'Kiểm chứng bởi X-Ops', sub: 'Tinh chỉnh liên tục giúp giảm tỷ lệ cảnh báo giả' },
        { icon: 'cloud', title: 'Cập nhật không gián đoạn', sub: 'Tự động đồng bộ luật mới xuống XDR, EDR, NDR & ITDR' }
      ],
      pricingSummary: 'Cập nhật tự động đi kèm các gói Sophos EDR, XDR, NDR, ITDR và MDR.'
    },
    'aiae-threat-protection': {
      layout: 'visual-bento',
      badgeLabel: 'Động cơ phòng thủ thời gian thực',
      coreSectionLabel: 'Các lớp Threat Protection',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      coreChips: ['Deep Learning AI', 'CryptoGuard', 'Exploit Prevention', 'Web & TLS Inspection'],
      standoutTiles: [
        { icon: 'shield', title: 'Ngăn chặn thời gian thực', sub: 'Chặn mã độc, ransomware và khai thác trước khi kích hoạt' },
        { icon: 'heartbeat', title: 'Đa lớp liên thông', sub: 'Đồng bộ từ Firewall biên mạng tới Endpoint và Email' },
        { icon: 'rollback', title: 'Tự động khôi phục tệp', sub: 'Giảm thiểu tối đa tổn thất dữ liệu nếu mã hóa xảy ra' },
        { icon: 'cpu', title: 'Vận hành gọn nhẹ', sub: 'Tối ưu hiệu năng trên cả thiết bị đầu cuối lẫn Firewall XGS' }
      ],
      pricingSummary: 'Động cơ cốt lõi tích hợp sẵn trên Endpoint, Firewall, Email và Workspace Protection.'
    },
    'tier-unified-context-lake': {
      layout: 'visual-bento',
      badgeLabel: 'Tầng 4 · Kho dữ liệu ngữ cảnh hợp nhất',
      coreSectionLabel: 'Vai trò Unified Context Lake',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      kpiStrip: [
        { value: '500+', label: 'Nguồn dữ liệu' },
        { value: '90 ngày', label: 'Lưu mặc định' },
        { value: '10 năm', label: 'Mở rộng SIEM' }
      ],
      coreChips: ['16 Control Points', 'Chuẩn hóa đa hãng', 'Nền tảng XDR / MDR / SIEM', 'Truy vấn tức thì'],
      standoutTiles: [
        { icon: 'next-gen-siem', title: 'Hợp nhất ngữ cảnh đa miền', sub: 'Gom Endpoint, Firewall, Identity, Email & Cloud về 1 nơi' },
        { icon: 'plug', title: 'Không phải xây SIEM rời', sub: 'Chuẩn hóa sẵn 500+ nguồn tích hợp bên thứ ba' },
        { icon: 'sparkles', title: 'Nạp trực tiếp cho AI', sub: 'Cung cấp dữ liệu sạch cho Agentic AI và chuyên gia SOC' },
        { icon: 'clock', title: 'Mở rộng lưu trữ linh hoạt', sub: 'Nâng từ 90 ngày lên 13 tháng – 10 năm với Next-Gen SIEM' }
      ],
      pricingSummary: 'Bao gồm 90 ngày mặc định trong XDR/MDR; mở rộng 13 tháng – 10 năm qua Next-Gen SIEM.'
    },
    'foundation-ai-native': {
      layout: 'visual-bento',
      badgeLabel: 'Nền tảng lõi Sophos Fusion',
      coreSectionLabel: 'Trụ cột AI-Native Defense System',
      standoutSectionLabel: 'Điểm nổi trội Sophos',
      kpiStrip: [
        { value: '625.000+', label: 'Tổ chức bảo vệ' },
        { value: '~89 giây', label: 'AI xử lý ~52% sự cố' },
        { value: '24/7', label: 'AI + Chuyên gia' }
      ],
      coreChips: ['Deep Learning AI', 'Agentic AI', 'Sophos AI Core & Assistant', 'Synchronized Security™'],
      standoutTiles: [
        { icon: 'sparkles', title: 'AI tích hợp từ kiến trúc lõi', sub: 'Không gắn rời — xuyên suốt từ ngăn chặn đến điều tra' },
        { icon: 'ciso-advantage', title: 'Tự động hóa có kiểm soát', sub: 'Tăng tốc xử lý cảnh báo nhưng vẫn giữ quyền duyệt của IT' },
        { icon: 'mdr', title: 'Kết hợp chuyên gia SOC', sub: 'Agentic AI sàng lọc nhanh, chuyên gia xử lý ca phức tạp' },
        { icon: 'heartbeat', title: 'Liên thông toàn hệ sinh thái', sub: 'Cả 16 Control Points & 500+ tích hợp cùng chia sẻ tín hiệu' }
      ],
      pricingSummary: 'Triết lý nền tảng hợp nhất trên toàn bộ hệ sinh thái Sophos Fusion.'
    }
  };

  var nodesById = {};
  var slideIds = [];
  var itemSlideIds = [];
  var tierLookup = {};
  var groupLookup = {};

  function registerNode(node) {
    if (!node || !node.id) return;
    if (!node.consultPitch && VISUAL_PITCH_BY_ID[node.id]) {
      node.consultPitch = VISUAL_PITCH_BY_ID[node.id];
    }
    if (!node.tierLabel) {
      if (node.kind === 'model') {
        node.tierLabel = 'Mô hình vận hành — SOPHOS FUSION';
      } else if (node.kind === 'foundation') {
        node.tierLabel = 'Nền tảng đáy — AI-NATIVE DEFENSE SYSTEM';
      } else if (node.tierId && tierLookup[node.tierId]) {
        node.tierLabel = 'Tầng ' + tierLookup[node.tierId].tierOrder + ' — ' + tierLookup[node.tierId].enName;
      } else {
        node.tierLabel = node.enName;
      }
    }
    if (node.groupLabel === undefined) {
      node.groupLabel = (node.groupId && groupLookup[node.groupId])
        ? groupLookup[node.groupId].enName
        : null;
    }
    if (!node.managementModel) {
      node.managementModel = formatManagementModelText(node.managementModels);
    }
    nodesById[node.id] = node;
    slideIds.push(node.id);
    if (node.kind === 'item') {
      itemSlideIds.push(node.id);
    }
  }

  var i, t, g, k;
  for (i = 0; i < managementModels.length; i++) {
    registerNode(managementModels[i]);
  }
  for (t = 0; t < tiers.length; t++) {
    tierLookup[tiers[t].id] = tiers[t];
    registerNode(tiers[t]);
    var groups = Array.isArray(tiers[t].groups) ? tiers[t].groups : [];
    for (g = 0; g < groups.length; g++) {
      groupLookup[groups[g].id] = groups[g];
      registerNode(groups[g]);
      var items = Array.isArray(groups[g].items) ? groups[g].items : [];
      for (k = 0; k < items.length; k++) {
        registerNode(items[k]);
      }
    }
  }
  registerNode(foundation);

  window.SP.FUSION_DATA = {
    title: 'SOPHOS FUSION',
    subtitle: 'Managed by Customers | Managed by Partners | Managed by Sophos',
    overview: {
      badge: 'KIẾN TRÚC SOPHOS FUSION',
      viTitle: 'Hệ thống phòng thủ an ninh mạng AI-native hợp nhất',
      headline:
        'Hợp nhất dịch vụ chuyên gia, điểm kiểm soát đa lớp, dữ liệu tình báo mối đe dọa và kho dữ liệu ngữ cảnh trên một kiến trúc mở.',
      summary:
        'Sophos Fusion kết nối toàn bộ năng lực phòng ngừa, vận hành SOC, dữ liệu từ 500+ tích hợp bên thứ ba và tình báo Sophos X-Ops vào nền tảng Unified Context Lake. Doanh nghiệp có thể tự vận hành, giao đối tác quản trị hoặc ủy quyền cho đội ngũ chuyên gia Sophos 24/7.',
      metrics: [
        { value: '625.000+', label: 'Tổ chức sử dụng' },
        { value: '500+', label: 'Tích hợp bên thứ ba' },
        { value: '~52%', label: 'Vụ việc AI tự xử lý' },
        { value: '~89 giây', label: 'Thời gian AI xử lý (TB)' }
      ],
      guide:
        'Rê chuột vào từng mô hình quản trị, tầng, nhóm hoặc thành phần trên sơ đồ để xem nhanh • Nhấn để ghim và xem chi tiết.'
    },
    managementModels: managementModels,
    tiers: tiers,
    foundation: foundation,
    nodesById: nodesById,
    nodeById: nodesById,
    slideIds: slideIds,
    itemSlideIds: itemSlideIds
  };
})();
