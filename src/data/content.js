/**
 * =========================================================================
 * FILE CẤU HÌNH NỘI DUNG DUY NHẤT (CONTENT CONFIG)
 * Bạn chỉ cần chỉnh sửa nội dung trong file này là website sẽ cập nhật ngay!
 * Tìm các dòng có chữ "// TODO:" để thay bằng thông tin thật của bạn.
 * =========================================================================
 */

export const content = {
  me: {
    // TODO: Thay tên người nhận và người gửi nếu muốn
    nguoiNhan: 'Mẹ yêu',
    nguoiGui: 'Con trai của mẹ', // TODO: Đổi thành tên bạn (VD: 'Tuấn', 'Hà', 'Con gái nhỏ'...)
    xungHo: { toi: 'con', nguoiNhan: 'mẹ' },

    // Bức thư tay cảm động mở màn
    thu: `Mẹ kính yêu của con!
Nhân ngày Phụ nữ Việt Nam 20/10, con làm trang web nhỏ này gửi riêng tặng mẹ – người phụ nữ tuyệt vời và quan trọng nhất trong cuộc đời con.

Cảm ơn mẹ đã luôn bao dung, tảo tần sớm hôm, chắt chiu từng giọt mồ hôi để nuôi nấng con nên người. Dù thời gian có làm mái tóc mẹ thêm sợi bạc, đôi bàn tay mẹ thêm những vết chai sần, thì với con, mẹ mãi mãi là người mẹ dấu yêu của con.

Con chúc mẹ mỗi ngày trôi qua đều ngập tràn niềm vui, thật nhiều sức khỏe, luôn an yên và thanh thản. Con yêu mẹ rất nhiều!`,

    // 8-10 nụ hoa trên Cây Yêu Thương (Mẹ chạm vào từng nụ để nở hoa và đọc)
    dieuBietOn: [
      'Hôm nào mà đau ốm cũng có mẹ chăm lo cho hết á hehe.',
      'Cơm mẹ nấu ngon nhứt.',
      'Mẹ lúc nào cũng sắm đồ đẹp cho con.',
      'Đi đâu xa mẹ cũng dặn đủ điều, lúc nào cũng là đứa con nít của mẹ.',
      'Ánh mắt tự hào và nụ cười rạng rỡ của mẹ mỗi khi kể về thành tích của con trai.',
      'Mẹ hay ăn ít rồi dành phần cho tụi con, nhớ ăn nhiều vô nha.',
      'Mẹ luôn lắng nghe, chở che và tin tưởng con ngay cả những lúc con vấp ngã nhất.',
      'Mẹ đã dành trọn cả thanh xuân quý giá nhất để vun vén cho tổ ấm gia đình mình.',
    ],

    // Hộp ký ức (Album polaroid có mặt sau ghi kỷ niệm)
    anh: [
      {
        src: '/images/me/1.jpg',
        moTa: 'Tốt nghiệp cấp 3.',
        kyNiem: 'Ngày sắp xa mẹ đi sì gòn đây. Nhìn tưởng chị em không á.',
      },
      {
        src: '/images/me/2.jpg',
        moTa: 'Chuyến đi Kontum cùng gia đình.',
        kyNiem: 'Hỏng biết sao cái mặt nhăn dữ hehe. Ước sau này được đi chơi với mẹ nhiều nhiều!',
      },
      {
        src: '/images/me/3.jpg',
        moTa: 'Tết cùng gia đình.',
        kyNiem: 'Con mong sau này sẽ được chụp hình tết với mẹ và gia đình hoài hehe.',
      },
      {
        src: '/images/me/4.jpg',
        moTa: 'Tặng mẹ cái ảnh thèn con trai dễ thương.',
        kyNiem: 'Lưu dề máy nhe mẹ!',
      },
    ],

    // 5 Phiếu quà tặng đặc biệt dành riêng cho Mẹ
    voucher: [
      {
        id: 'v-1',
        tieuDe: 'Phiếu: Một cuộc gọi video dui dui',
        moTa: 'Mẹ kể chuyện gì con cũng nghe, con không bận việc gì khác. Mẹ chỉ cần ngồi nghỉ ngơi và tám thoải mái!',
        hanDung: 'Vô thời hạn',
      },
      {
        id: 'v-2',
        tieuDe: 'Phiếu: Một bài hát con hát tặng mẹ',
        moTa: 'Mẹ chọn bài, con thu âm gửi qua tin nhắn thoại. Hát dở thì mẹ cứ cười, con chịu!',
        hanDung: 'Áp dụng trọn đời',
      },
    ],

    // TODO: Thay số điện thoại thật của bạn ở đây để mẹ bấm nút nhắn tin trực tiếp
    lienHe: {
      zalo: '0965607840', // TODO: Thay bằng SĐT Zalo của bạn (không có dấu cách)
      loiNhanSan: 'Con ơi, mẹ vừa xem xong món quà 20/10 con làm tặng mẹ rồi nè, mẹ xúc động và vui lắm! Cảm ơn con yêu nhé ❤️',
    },

    loiKet: 'Chúc Mẹ ngày 20/10 ngập tràn nụ cười, luôn mạnh khỏe và hạnh phúc bên gia đình!',
  },
};
