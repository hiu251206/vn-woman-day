# 🌸 Gửi Yêu Thương 20/10 – Website Tương Tác Dành Riêng Cho Mẹ & Em Gái

Website tương tác đặc biệt nhân ngày **Phụ nữ Việt Nam 20/10**, được chuẩn bị sẵn nội dung để **Mẹ** và **Em gái** tự do khám phá, chơi mini-game và đón nhận tình cảm.

Ứng dụng viết hoàn toàn bằng **JavaScript (React 19 + Vite)**, giao diện 100% tiếng Việt, tối ưu trải nghiệm mượt mà trên điện thoại di động (mobile-first) để gửi trực tiếp qua Zalo / Messenger.

---

## 🔗 Cấu trúc đường dẫn (Routes)

Bạn chỉ cần gửi trực tiếp đường link tương ứng:
- **`https://tên-miền-của-bạn/`** : Trang chủ với đồng hồ đếm ngược 20/10 và 2 cánh cổng chọn người nhận.
- **`https://tên-miền-của-bạn/me`** : Trải nghiệm riêng dành cho **Mẹ** (chậm rãi, ấm áp, chữ to, xúc động).
- **`https://tên-miền-của-bạn/em`** : Trải nghiệm riêng dành cho **Em gái** (vui nhộn, năng động, đố vui, mini-game hứng tim và vòng quay may mắn).

---

## ✨ Trải nghiệm chi tiết của từng người nhận

### 1. Dành cho Mẹ (`/me`)
- ✉️ **Phong thư sáp 3D**: Chạm để mở thư niêm phong, lá thư tay trượt ra và hiện dần từng chữ kiểu máy đánh chữ (có nút xem toàn bộ và đọc lại).
- 🌸 **Cây Yêu Thương**: Cây nở hoa tương tác. Mẹ chạm vào từng nụ hoa trên cành để hoa nở rộ và mở ra một điều con biết ơn mẹ. Khi nở hết 8 đóa hoa, pháo hoa cánh hoa hồng sẽ bay rực rỡ.
- 📷 **Hộp Ký Ức**: Khung ảnh polaroid hoài niệm dán băng dính washi, chạm vào ảnh để lật xem dòng tâm sự kỷ niệm phía sau.
- 🎟️ **Voucher Yêu Thương**: 5 phiếu quà tặng đặc quyền (nấu cơm, massage ngâm chân, du lịch...) chạm để mở khóa kèm hiệu ứng đóng dấu mộc đỏ.
- 🤗 **Cái ôm & Nhắn tin**: Nút *"Gửi lại một cái ôm thật chặt 🤗"* kích hoạt pháo hoa trái tim, kèm nút mở nhanh Zalo/SMS soạn sẵn lời nhắn gửi lại cho con.

### 2. Dành cho Em gái (`/em`)
- 😎 **Màn mở đầu**: Lời thách đấu vui nhộn nhận quà 20/10.
- ❓ **Quiz "Em hiểu anh/chị đến đâu?"**: Bộ câu hỏi trắc nghiệm vui nhộn với phản hồi hài hước ngay khi chọn và trao danh hiệu (VD: *Em Gái Kim Cương Đỉnh Nóc Kịch Trần*).
- 🧺 **Mini Game "Hứng Tim 20/10"**: Game 60fps mượt mà, kéo giỏ hoặc bấm phím trái/phải để hứng tim/ngôi sao trong 30 giây đạt mốc điểm mở khóa quà.
- 🎡 **Vòng Quay May Mắn**: Vòng quay quà tặng thực tế (trà sữa, lì xì, xem phim, ăn uống...), có giới hạn số lượt quay và nút đặt lại cho bạn kiểm tra.
- 📸 **Album Anh Em**: Ảnh kỷ niệm kèm những dòng chú thích dí dỏm.
- 💬 **Tâm sự & Đòi quà**: Lời nhắn gửi yêu thương và nút bấm mở Zalo/SMS đòi quà ngay lập tức.

---

## 🛠️ Tech Stack

- **React 19 + Vite** (100% JavaScript `.jsx` / `.js`)
- **Tailwind CSS v4** + `@tailwindcss/vite`
- **Framer Motion** (Chuyển cảnh, mở phong thư 3D, lật thẻ)
- **HTML5 Canvas & requestAnimationFrame** (Cánh hoa rơi, sao lấp lánh, mini-game hứng tim 60fps)
- **canvas-confetti** (Hiệu ứng pháo hoa hoa hồng và trái tim)
- **Web Audio API** (Bộ tạo hợp âm du dương khi chưa có file MP3)

---

## ✍️ Hướng dẫn thay đổi nội dung (Cực kỳ đơn giản)

Toàn bộ văn bản, câu hỏi quiz, quà tặng, lời chúc được gom vào **duy nhất một file**:
```
src/data/content.js
```
Bạn chỉ cần mở file này và tìm các dòng có chữ `// TODO:` để thay bằng thông tin thật:
- **Tên người nhận & người gửi**: `nguoiNhan`, `nguoiGui`
- **Nội dung thư tay**: `thu`
- **Các điều biết ơn trên Cây Yêu Thương**: `dieuBietOn`
- **Phiếu quà tặng của mẹ**: `voucher`
- **Câu hỏi đố vui em gái**: `quiz`
- **Phần thưởng vòng quay**: `phanThuongVongQuay`
- **Số điện thoại nhận tin nhắn**: `lienHe.zalo`, `lienHe.sms`

### Thêm hình ảnh thật:
- Đặt ảnh của **Mẹ** vào thư mục: `public/images/me/` (ví dụ `1.jpg`, `2.jpg`...).
- Đặt ảnh của **Em gái** vào thư mục: `public/images/em/` (ví dụ `1.jpg`, `2.jpg`...).
- *(Nếu chưa có ảnh thật, website sẽ tự động hiển thị hình minh họa ấm áp dự phòng, tuyệt đối không bị vỡ giao diện).*

### Đổi nhạc nền MP3:
- Đặt file nhạc yêu thích vào: `public/audio/bgm.mp3`.
- Nếu không có file này, hệ thống sẽ tự động phát giai điệu piano/bell êm đềm tổng hợp qua Web Audio API khi người dùng nhấn bật nhạc.

---

## 🚀 Cài đặt & Chạy ứng dụng

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy môi trường phát triển (Dev)
npm run dev

# 3. Kiểm tra lỗi mã nguồn (Lint)
npm run lint

# 4. Đóng gói bản sản xuất (Production Build)
npm run build
```

---

## 🌐 Hướng dẫn Deploy lên Vercel / Netlify

Website đã được cấu hình sẵn các file chuyển hướng SPA (`vercel.json` và `public/_redirects`) để khi người nhận truy cập thẳng vào link `/me` hoặc `/em` và bấm F5/Refresh thì **hoàn toàn không bị lỗi 404**.

### Deploy lên Vercel:
1. Đẩy code lên GitHub.
2. Truy cập [vercel.com](https://vercel.com/) và import repository.
3. Vercel tự động nhận diện `Vite` -> Nhấn **Deploy**.
4. Lấy link Vercel gửi cho mẹ (`https://.../me`) và em gái (`https://.../em`).

### Deploy lên Netlify:
1. Truy cập [netlify.com](https://netlify.com/) -> Chọn repository GitHub.
2. Build command: `npm run build`, Publish directory: `dist`.
3. Nhấn **Deploy site**.

---

## 📱 Khả năng tương thích & Tiếp cận (Accessibility)
- Đã tối ưu cho mọi kích thước màn hình điện thoại (`360px`, `390px`, `414px`, `768px+`).
- Chữ to rõ ràng (thiệp Mẹ từ 18px trở lên, độ tương phản cao cho người lớn tuổi).
- Nút bấm to tối thiểu 44px - 48px, dễ chạm bằng ngón tay.
- Tự động tôn trọng cài đặt `prefers-reduced-motion` của hệ điều hành.
- Thẻ xem trước Open Graph (`og:title`, `og:description`, `og:image`) hiển thị đẹp khi gửi link qua Zalo/Messenger.

---

❤️ *Chúc Mẹ và Em gái của bạn có một ngày 20/10 thật nhiều niềm vui và ấm áp!*
