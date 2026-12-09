export const state = {
  user: null,
  users: [],
  specializations: [],
  doctors: [],
  selectedDoctorId: null,
};

export const waitlistCopy = {
  patient: {
    accepted: "Lịch đã đặt, chờ xác nhận",
    declined: "Đề xuất đã kết thúc. Kết cục: đã từ chối",
    expired: "Đề xuất đã kết thúc. Kết cục: quá hạn",
  },
  staff: {
    invited: "Đã mời ",
    accepted: "Có lịch mới",
    declined: "Đã từ chối",
    expired: "Đã quá hạn",
    no_candidate: "không có người chờ phù hợp",
    exhausted: "đã xét hết danh sách, không ai nhận",
    under_30: "suất không được mời vì còn dưới 30 phút",
    past_start: "suất không được mời vì đã qua giờ bắt đầu",
    invalid_slot: "suất không hợp lệ vì giờ ngược hoặc chồng giờ",
    invalid_type: "suất không được mời vì hình thức không hợp lệ",
    invalid_target: "suất không được mời vì đích hoặc suất không còn dùng được",
  },
  closed: {
    not_valid: "không còn hiệu lực",
    entry_removed: "dòng chờ đã được gỡ",
    overlap: "trùng giờ với lịch đang có",
    not_on_list: "không còn trong danh sách chờ",
    slot_not_for_offer: "suất không còn dành cho đề xuất này",
    already_on_slot: "đã có lịch trên suất này",
  },
  offerStatus: {
    open: "Đang mời",
    accepted: "Đã chấp nhận",
    declined: "Đã từ chối",
    expired: "Quá hạn",
  },
  notDelivered: "Tin chưa tới",
};

export const labels = {
  patient: "Bệnh nhân",
  staff: "Nhân viên",
  booked: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  cancelled: "Đã hủy",
  in_person: "Khám trực tiếp",
  online: "Tư vấn online",
  available: "Còn trống",
};
