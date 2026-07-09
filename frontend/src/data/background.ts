export interface BackgroundSection {
  id: string;
  title: string;
  content: string[];
}

export interface BackgroundNeed {
  need: string;
  solution: string;
}

export const PROJECT_BACKGROUND = {
  title: 'Bối cảnh đề tài',
  subtitle: 'Hệ thống Quản lý Thư viện Số — Thư viện số Thăng Long',
  sections: [
    {
      id: 'general',
      title: '1. Bối cảnh chung',
      content: [
        'Thư viện là một phần quan trọng trong hệ thống giáo dục và nghiên cứu, nơi lưu trữ, quản lý và cung cấp tài liệu phục vụ học tập, giảng dạy và tra cứu. Tại các trường đại học, thư viện không chỉ là kho sách vật lý mà còn là trung tâm chia sẻ tri thức, hỗ trợ sinh viên và giảng viên tiếp cận nguồn tài liệu một cách hiệu quả.',
        'Trong bối cảnh chuyển đổi số đang diễn ra mạnh mẽ tại Việt Nam, việc ứng dụng công nghệ thông tin vào quản lý thư viện trở thành xu hướng tất yếu. Các thư viện truyền thống với phương thức quản lý thủ công bằng sổ sách, phiếu mượn trả giấy đang dần bộc lộ nhiều hạn chế, đặc biệt khi quy mô tài liệu và số lượng bạn đọc ngày càng tăng.',
      ],
    },
    {
      id: 'problems',
      title: '2. Vấn đề của quản lý thư viện truyền thống',
      content: [
        'Quản lý kho sách kém hiệu quả: Việc theo dõi số lượng bản in, trạng thái sách (sẵn có, đang mượn, quá hạn), vị trí trên kệ… được thực hiện bằng ghi chép tay, dễ sai sót và khó cập nhật kịp thời.',
        'Xử lý mượn – trả chậm trễ: Phiếu mượn trả giấy tốn thời gian tra cứu, dễ thất lạc, khó thống kê lịch sử giao dịch của từng bạn đọc.',
        'Khó kiểm soát sách quá hạn: Thủ thư phải đối chiếu thủ công ngày hết hạn mượn, dễ bỏ sót, ảnh hưởng đến việc thu hồi tài liệu và quản lý quy định thư viện.',
        'Thiếu công cụ báo cáo: Việc thống kê số lượng mượn theo thể loại, tỷ lệ trả đúng hạn, số lượng thành viên hoạt động… phụ thuộc vào tổng hợp thủ công, mất nhiều thời gian và thiếu tính chính xác.',
        'Khó mở rộng quy mô: Khi số lượng đầu sách và bạn đọc tăng lên, hệ thống quản lý thủ công không đáp ứng được nhu cầu vận hành liên tục và minh bạch.',
      ],
    },
    {
      id: 'trends',
      title: '3. Xu hướng thư viện số và chuyển đổi số',
      content: [
        'Thư viện số (Digital Library) là mô hình thư viện ứng dụng công nghệ thông tin để số hóa quy trình quản lý, lưu trữ và tra cứu tài liệu. Thay vì phụ thuộc hoàn toàn vào sổ sách và phiếu giấy, thư viện số cho phép quản lý kho sách tập trung, theo dõi giao dịch mượn – trả theo thời gian thực, tự động cảnh báo sách quá hạn, thống kê báo cáo nhanh chóng và sao lưu dữ liệu an toàn.',
        'Cùng với sự phát triển của các công nghệ web hiện đại như React, TypeScript và Tailwind CSS, việc xây dựng hệ thống quản lý thư viện trên nền tảng web trở nên khả thi hơn: giao diện thân thiện, dễ sử dụng, triển khai linh hoạt và chi phí hợp lý.',
      ],
    },
    {
      id: 'motivation',
      title: '4. Lý do thực hiện đề tài',
      content: [
        'Xuất phát từ thực trạng quản lý thư viện còn nhiều thủ công và nhu cầu số hóa quy trình, nhóm thực hiện đề tài "Hệ thống Quản lý Thư viện Số" (Thư viện số Thăng Long) nhằm xây dựng một ứng dụng web hỗ trợ thủ thư quản lý toàn diện các hoạt động thư viện.',
      ],
    },
    {
      id: 'scope',
      title: '5. Phạm vi và đối tượng sử dụng',
      content: [
        'Hệ thống hướng tới thủ thư và quản trị viên thư viện tại các cơ sở giáo dục, thư viện quy mô nhỏ và vừa. Người dùng chính là cán bộ thư viện thực hiện các tác vụ hàng ngày: quản lý kho, xử lý mượn trả, theo dõi bạn đọc và lập báo cáo — thay vì phải tra cứu sổ sách thủ công.',
      ],
    },
  ] satisfies BackgroundSection[],
  needs: [
    { need: 'Quản lý kho sách', solution: 'Module Kho sách: thêm, sửa, xóa, tra cứu đầu sách theo ISBN, thể loại, trạng thái' },
    { need: 'Quản lý bạn đọc', solution: 'Module Thành viên: đăng ký, khóa/mở tài khoản, mã thành viên tự động' },
    { need: 'Mượn – trả sách', solution: 'Module Giao dịch: ghi nhận mượn/trả, tính ngày hết hạn, tự động đánh dấu quá hạn' },
    { need: 'Theo dõi tổng quan', solution: 'Dashboard: thống kê sách, thành viên, giao dịch, cảnh báo quá hạn' },
    { need: 'Báo cáo thống kê', solution: 'Module Báo cáo: phân tích theo thể loại, tỷ lệ trả, top sách mượn nhiều' },
    { need: 'Cấu hình linh hoạt', solution: 'Module Cài đặt: thời hạn mượn, phí quá hạn, sao lưu/khôi phục dữ liệu' },
  ] satisfies BackgroundNeed[],
};
