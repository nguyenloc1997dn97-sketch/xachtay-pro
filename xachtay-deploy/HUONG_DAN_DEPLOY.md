# HƯỚNG DẪN DEPLOY XÁCH TAY PRO
## Lên web miễn phí trong 15 phút — không cần biết code

---

## CẤU TRÚC PROJECT

```
xachtay-pro/
├── server.js          ← Backend (Node.js + SQLite)
├── package.json       ← Thông tin dependencies
├── render.yaml        ← Cấu hình Render tự động
├── .gitignore         ← Bỏ qua node_modules
└── public/
    └── index.html     ← Toàn bộ giao diện web
```

---

## BƯỚC 1 — TẠO TÀI KHOẢN GITHUB (miễn phí)

1. Vào https://github.com → bấm "Sign up"
2. Nhập email, mật khẩu, tên đăng nhập
3. Xác nhận email

---

## BƯỚC 2 — ĐẨY CODE LÊN GITHUB

### Cách A: Dùng GitHub Desktop (dễ nhất, không cần gõ lệnh)

1. Tải GitHub Desktop tại: https://desktop.github.com
2. Đăng nhập tài khoản GitHub vừa tạo
3. Bấm "File → New Repository"
   - Name: `xachtay-pro`
   - Local Path: chọn thư mục chứa project
   - Bấm "Create Repository"
4. Kéo thả toàn bộ file vào thư mục đó
5. Bấm "Commit to main" → "Publish repository"
6. Chọn Public → bấm "Publish Repository"

### Cách B: Dùng Terminal (nếu có)

```bash
cd xachtay-pro
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/[USERNAME]/xachtay-pro.git
git push -u origin main
```

---

## BƯỚC 3 — DEPLOY LÊN RENDER (miễn phí)

1. Vào https://render.com → "Get Started for Free"
2. Đăng ký bằng tài khoản **GitHub** (chọn "Sign up with GitHub")
3. Bấm "New +" → chọn "Web Service"
4. Bấm "Connect" cạnh repo `xachtay-pro`
5. Điền thông tin:
   - **Name**: `xachtay-pro`
   - **Region**: Singapore (gần VN nhất)
   - **Branch**: main
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
6. Bấm "Create Web Service"
7. Đợi ~3 phút để build xong

### Sau khi deploy xong:
- Render cấp URL dạng: `https://xachtay-pro-xxxx.onrender.com`
- Đây là link để bạn và vợ truy cập từ bất kỳ thiết bị nào!

---

## LƯU Ý QUAN TRỌNG VỀ RENDER FREE TIER

**Vấn đề**: Render free tier "ngủ" sau 15 phút không có ai truy cập.
Khi ai đó vào lần đầu sau khi ngủ, sẽ cần đợi ~30 giây để server khởi động lại.

**Giải pháp**: Dùng UptimeRobot để ping server mỗi 14 phút (miễn phí):
1. Vào https://uptimerobot.com → tạo tài khoản miễn phí
2. "Add New Monitor" → HTTP(s)
3. URL: dán URL Render của bạn + `/api/health`
4. Interval: 14 minutes
5. Bấm "Create Monitor"

Với cách này server luôn hoạt động, không bao giờ ngủ!

---

## DỮ LIỆU CÓ MẤT KHÔNG?

Render free tier dùng filesystem tạm thời — dữ liệu có thể mất khi server restart (khoảng 1 lần/tuần).

**Giải pháp dài hạn** (khi cần): Nâng lên Render $7/tháng để có persistent disk, hoặc dùng PlanetScale (MySQL miễn phí).

Tạm thời có thể dùng tính năng Export CSV để backup dữ liệu hàng ngày.

---

## BƯỚC 4 — SHARE LINK CHO VỢ

Sau khi có URL Render, chỉ cần gửi link đó cho vợ qua Zalo/Messenger. Vợ mở trình duyệt → vào link → dùng ngay, không cần cài gì!

---

## HỎI ĐÁP NHANH

**Q: Mỗi tháng tốn bao nhiêu?**
A: 0đ. Render Free + GitHub Free = hoàn toàn miễn phí.

**Q: Vợ và tôi có thấy cùng dữ liệu không?**
A: Có! Dữ liệu lưu trên server, mọi thiết bị đều thấy giống nhau.

**Q: Có thể dùng trên điện thoại không?**
A: Có, giao diện responsive — dùng tốt trên mobile.

**Q: Sau này muốn thêm tính năng mới thì sao?**
A: Sửa code → push lên GitHub → Render tự động deploy lại.
