"use strict";

const stories = [
  {
    boss: "Bò Sếp", icon: "🐂", topic: "KPI & bài toán kinh doanh", color: "peach",
    title: "Làm app cho bằng trại bên",
    scene: "Sáng thứ Hai ở Bến Cát, Bò Sếp đập bàn: “Trại bên có app đặt sữa rồi. Mình làm app có cả nhạc chuông bò rống luôn!” Chị giao hàng nói tuần rồi cứ 10 đơn lại có 2 đơn giao nhầm vì tin nhắn nằm rải rác.",
    question: "Anh Long nên chốt gì trước khi bàn chuyện làm app?",
    options: [
      ["Lấy lượt tải app làm KPI, cuối tháng phát voucher kéo lượt tải.", "Lượt tải có thể tăng dù tỷ lệ giao nhầm vẫn y nguyên."],
      ["Đo tỷ lệ giao nhầm hiện tại, tìm nguyên nhân và đặt mục tiêu giảm từ 20% xuống 5% trong thử nghiệm.", "Bò Sếp cất nhạc chuông. Cả đội đã có số ban đầu, mục tiêu và một lý do để thử giải pháp."],
      ["Chốt làm app trong hai tuần, ra mắt rồi hỏi khách có thích không.", "Hỏi khách có thích app giúp đo cảm nhận, nhưng chưa cho biết đơn hàng có bớt giao nhầm."]
    ],
    correct: 1, term: "KPI", lesson: "KPI là chỉ số theo dõi một mục tiêu quan trọng. Ghi số hiện tại, số muốn đạt, thời hạn và cách đo trước khi chọn công cụ."
  },
  {
    boss: "Bò Giấy Tờ", icon: "📋", topic: "Quy trình & tự động hóa", color: "lavender",
    title: "Con dấu chạy ba vòng",
    scene: "Ở quầy sữa Lái Thiêu, đơn hoàn tiền phải đi qua ba sổ. Hai sổ chép cùng một dòng, sổ cuối chờ Bò Kế Toán đi ăn bánh bèo về mới ký. Bò Giấy Tờ tính mua phần mềm để sao y nguyên ba sổ.",
    question: "Bước đầu tiên để số hóa quy trình này là gì?",
    options: [
      ["Vẽ quy trình hiện tại, bỏ bước chép trùng và xác định trường hợp nào cần duyệt trước khi tự động hóa.", "Bớt hai lượt chép tay mà vẫn giữ được quyền duyệt cần thiết. Bò Kế Toán ăn bánh bèo trong hòa bình."],
      ["Biến cả ba sổ thành form online và giữ nguyên thứ tự duyệt.", "Đổi sổ giấy thành form giúp lưu trữ dễ hơn, nhưng công việc trùng và thời gian chờ vẫn còn."],
      ["Cho hệ thống tự duyệt mọi khoản hoàn tiền để giảm thời gian xử lý.", "Cách này giảm thời gian nhưng bỏ luôn kiểm soát đối với khoản tiền lớn và trường hợp bất thường."]
    ],
    correct: 0, term: "Quy trình", lesson: "Vẽ ai làm gì, chờ ai và xử lý ngoại lệ ra sao. Bỏ thao tác thừa, giữ bước kiểm soát cần thiết rồi mới tự động hóa."
  },
  {
    boss: "Bò Báo Cáo", icon: "📊", topic: "Dữ liệu & nguồn chuẩn", color: "mint",
    title: "Ba báo cáo, bốn con số",
    scene: "Trong cuộc họp cuối tháng, sales báo 120 đơn, kho nói 98, kế toán đếm 91. Bò Báo Cáo mở thêm file FINAL_v12_CHỐT_THIỆT và ra số 130. Mỗi bên đang gọi một trạng thái khác nhau là “đơn bán”.",
    question: "Chốt thế nào để báo cáo tháng sau so được với tháng này?",
    options: [
      ["Dùng số của kho vì kho là nơi giao hàng cuối cùng.", "Số kho hữu ích cho vận hành, nhưng chưa giải quyết cách hiểu khác nhau về chỉ số."],
      ["Lấy trung bình bốn con số và dùng cùng công thức mỗi tháng.", "Công thức nhất quán vẫn cho kết quả thiếu ý nghĩa nếu bốn số đo bốn thứ khác nhau."],
      ["Thống nhất định nghĩa, nguồn dữ liệu, cách xử lý đơn hủy và người chịu trách nhiệm cập nhật.", "Giờ mỗi đội có thể truy ra một số được tính từ đâu. File CHỐT_THIỆT nghỉ hưu."]
    ],
    correct: 2, term: "Nguồn dữ liệu chuẩn", lesson: "Mỗi chỉ số cần định nghĩa, nguồn, cách tính và người phụ trách. “Đơn đã thanh toán” và “đơn đã giao” có thể cùng đúng vì chúng đo hai việc khác nhau."
  },
  {
    boss: "Bò Tích Hợp", icon: "🔌", topic: "API & tích hợp", color: "yellow",
    title: "Đơn sữa chạy qua hai chuồng",
    scene: "Khách vừa đặt sữa trên web. Kho chưa hay, còn Bò Tích Hợp bảo cứ chụp màn hình gửi qua nhóm chat. Một lần web gửi lại đơn vì mạng chậm, kho soạn hai thùng giống hệt nhau.",
    question: "Business nên thống nhất điều gì với tech khi kết nối web và kho qua API?",
    options: [
      ["Chốt trường dữ liệu, mã đơn duy nhất, cách xác nhận, xử lý lỗi và chống trùng khi gửi lại.", "Cùng một mã đơn đi qua hai lần, kho vẫn chỉ tạo một đơn. Hai bên biết lúc nào cần can thiệp."],
      ["Chỉ yêu cầu đồng bộ tức thời, để bên kho tự chọn trường dữ liệu sau.", "Tốc độ là một yêu cầu hữu ích. Hai bên vẫn cần thống nhất dữ liệu và cách biết đơn đã vào kho."],
      ["Cho web gửi lại đơn sau mỗi phút tới khi thấy tên khách xuất hiện ở kho.", "Một khách có thể mua nhiều đơn. Tên khách không đủ để phân biệt đơn mới với đơn gửi lại."]
    ],
    correct: 0, term: "API", lesson: "API là cách hai hệ thống trao đổi theo quy ước. Business cần chốt dữ liệu và kết quả mong đợi, kể cả khi lỗi hoặc gửi lại."
  },
  {
    boss: "Bò Sản Phẩm", icon: "🛠️", topic: "MVP & ưu tiên phạm vi", color: "peach",
    title: "App có luôn bản đồ cỏ?",
    scene: "Trại chỉ còn hai tuần trước hội chợ. Bò Sản Phẩm muốn đặt sữa, tích điểm, bản đồ cỏ và avatar đội nón bảo hiểm. Giả thuyết của anh Long là khách quen chịu đặt trước nếu thấy được giờ nhận.",
    question: "Bản thử nghiệm đầu tiên nên gồm những gì?",
    options: [
      ["Vẽ đủ các tính năng rồi cho khách bình chọn giao diện yêu thích.", "Bình chọn cho biết sở thích về giao diện. Anh Long cần biết khách có thật sự đặt và nhận sữa không."],
      ["Cho một nhóm khách quen đặt sữa và chọn giờ nhận, rồi đo số đơn hoàn tất.", "Một luồng đặt sữa nhỏ đã đủ để kiểm tra giả thuyết trong hai tuần."],
      ["Làm tích điểm trước để khách mở app đều, thêm đặt sữa sau hội chợ.", "Tích điểm có thể tăng tương tác, nhưng chưa kiểm chứng nhu cầu đặt trước."]
    ],
    correct: 1, term: "MVP", lesson: "MVP là phiên bản nhỏ nhất đủ để kiểm chứng giả thuyết với người dùng thật. Chọn một luồng dùng được và đo kết quả."
  },
  {
    boss: "Bò Chất Lượng", icon: "🧪", topic: "Acceptance criteria & UAT", color: "lavender",
    title: "Chạy được, trừ lúc mất mạng",
    scene: "Bò Chất Lượng demo nút hoàn tiền. Một đơn bình thường chạy trơn tru. Chị thu ngân hỏi: “Khách bấm hai lần thì sao? Tiền về rồi mà màn hình báo lỗi thì sao?” Cả chuồng bỗng im re.",
    question: "Anh Long nên yêu cầu gì trước khi duyệt triển khai?",
    options: [
      ["Duyệt sau khi demo luồng bình thường và mở nhóm chat để báo lỗi khi chạy thật.", "Kênh báo lỗi hữu ích sau khi ra mắt. Các tình huống có thể hoàn tiền sai cần được kiểm tra trước."],
      ["Để tech tự kiểm tra rồi gửi ảnh màn hình thành công cho bên nghiệp vụ.", "Tech kiểm tra hệ thống. Thu ngân còn cần xác nhận luồng đó phù hợp công việc và xử lý được ngoại lệ."],
      ["Viết kết quả mong đợi cho ca thường, bấm trùng và mất mạng. Cho thu ngân thực hiện UAT trên môi trường thử.", "Thu ngân phát hiện ca bấm trùng và cùng tech chốt cách hiển thị trạng thái trước ngày mở bán."]
    ],
    correct: 2, term: "UAT", lesson: "UAT là kiểm thử chấp nhận của người dùng nghiệp vụ. Tiêu chí nghiệm thu mô tả hành vi quan sát được, kèm các ca ngoại lệ có ảnh hưởng."
  },
  {
    boss: "Bò AI", icon: "🤖", topic: "AI & bảo mật dữ liệu", color: "mint",
    title: "Chatbot thuộc lòng số khách",
    scene: "Bò AI muốn dán nguyên danh sách đơn hàng và số điện thoại vào chatbot công cộng để soạn tin chăm sóc khách. Bò còn định bật tính năng tự gửi để sáng mai ngủ nướng.",
    question: "Thử AI thế nào để vẫn kiểm soát dữ liệu và chất lượng?",
    options: [
      ["Dùng công cụ đã được duyệt, dùng dữ liệu giả hoặc đã loại thông tin định danh khi thử, và có người duyệt bản nháp.", "AI vẫn soạn được mẫu tin. Người phụ trách kiểm tra nội dung, chính sách và dữ liệu trước khi dùng thật."],
      ["Chia danh sách thật làm nhiều phần nhỏ rồi dán vào chatbot, sau đó xóa lịch sử.", "Mỗi phần vẫn có dữ liệu thật. Xóa lịch sử phía người dùng không xác nhận được cách nhà cung cấp xử lý dữ liệu."],
      ["Để chatbot tự gửi cho một nhóm nhỏ khách, rồi dựa vào phản hồi để sửa.", "Giới hạn nhóm thử giảm phạm vi ảnh hưởng, nhưng tin nhắn sai vẫn có thể đến khách trước khi có người kiểm tra."]
    ],
    correct: 0, term: "Dữ liệu cá nhân & AI", lesson: "Chỉ dùng công cụ theo chính sách công ty. Giảm dữ liệu gửi vào, kiểm tra đầu ra và giữ người chịu trách nhiệm ở bước quyết định."
  },
  {
    boss: "Bò Tổng Quản", icon: "👑", topic: "Go-live & quản lý thay đổi", color: "yellow",
    title: "Đêm mở cổng chuồng số",
    scene: "Bò Tổng Quản muốn đổi hệ thống cả trại vào sáng hội chợ. Ca đêm chưa được tập, kho chưa biết gọi ai nếu đơn đứng. Anh Long còn một lần thuyết phục cả đàn.",
    question: "Chọn kế hoạch nào để hệ thống mới có cơ hội được dùng lâu dài?",
    options: [
      ["Bật đồng loạt vào sáng hội chợ, gửi tài liệu rồi xử lý từng lỗi trong nhóm chat.", "Chạy cùng lúc giúp đồng bộ, nhưng đổi hệ thống vào lúc đông đơn làm tăng thiệt hại nếu luồng bị lỗi."],
      ["Chạy thử tại một quầy, tập huấn theo ca, chỉ định đầu mối hỗ trợ, theo dõi tỷ lệ dùng và đặt ngưỡng quay về quy trình cũ.", "Quầy thử nghiệm học được cách xử lý đơn lỗi. Cả trại có số liệu để quyết định khi nào mở rộng."],
      ["Mỗi ca tự chọn ngày chuyển; đợi một tháng rồi hỏi hệ thống có được dùng thường xuyên không.", "Các ca cần tập huấn linh hoạt. Thiếu người điều phối và số liệu hằng ngày sẽ khó phát hiện vấn đề sớm."]
    ],
    correct: 1, term: "Go-live", lesson: "Go-live là đưa hệ thống vào sử dụng thật. Chốt người hỗ trợ, cách đo mức sử dụng, tiêu chí mở rộng và ngưỡng quay về phương án đã chuẩn bị."
  }
];
