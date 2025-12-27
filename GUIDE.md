# 🎓 Mini Quizlet AI - Hướng Dẫn Hoàn Chỉnh

## 🌟 Tính Năng Mới Trong Phiên Bản Nâng Cao

### 1. **Xáo Trộn Từ Vựng** 🔀

- Nút **"🔀 Xáo trộn"** giúp bạn học từ vựng theo thứ tự ngẫu nhiên
- Tăng hiệu quả học tập bằng cách thay đổi thứ tự từ
- Mỗi lần xáo trộn sẽ bắt đầu từ từ đầu tiên trong danh sách mới

### 2. **Thống Kê Học Tập** 📊

- Click **"📊 Thống kê"** để xem chi tiết tiến độ học
- Hiển thị:
  - **Tổng từ vựng**: Tổng số từ bạn đã thêm
  - **Đã ghi nhớ**: Số từ bạn đã đánh dấu "✅ Đã ghi nhớ"
  - **Tỷ lệ hoàn thành**: Phần trăm từ đã học
  - **Còn lại**: Số từ chưa học

### 3. **Ghi Nhớ Từ** ✅

- Khi hiện nghĩa, bạn sẽ thấy nút **"✅ Đã ghi nhớ"**
- Click để đánh dấu từ đã học
- Từ sẽ hiển thị badge **"✅ Đã học"** ở phía dưới
- Giúp theo dõi tiến độ học tập của bạn

### 4. **Giao Diện Cải Tiến** 🎨

- **Gradient đẹp mắt**: Header có màu gradient tím-xanh
- **Hiệu ứng hoạt hình**: Các thẻ xuất hiện với hiệu ứng trượt êm
- **Dark Mode**: Tự động nhận diện chế độ sáng/tối của hệ thống
- **Responsive Design**: Tự động thích ứng với mọi kích thước màn hình
- **Hover Effects**: Các nút có hiệu ứng khi di chuột

### 5. **Bảng Thống Kê Tiến Độ** 📈

- Header hiển thị thanh tiến độ theo thời gian thực
- Xem ngay số từ và tiến độ học tập

## 📖 Hướng Dẫn Sử Dụng Chi Tiết

### Bắt Đầu Học Tập

#### Bước 1: Thêm Từ Vựng

```
1. Nhập từ tiếng Anh vào ô input (ví dụ: "beautiful")
2. Nhấn Enter hoặc click "✨ Thêm từ bằng AI"
3. Chờ AI tạo nghĩa (3-5 giây)
4. Từ sẽ xuất hiện trong danh sách
```

#### Bước 2: Học Flashcard

```
1. Nhìn vào từ tiếng Anh
2. Cố gắng nhớ nghĩa
3. Nhấn Space hoặc click "👁️ Hiện" để xem nghĩa
4. Nếu nhớ được, click "✅ Đã ghi nhớ"
5. Nhấn → hoặc click "Tiếp theo" để học từ tiếp theo
```

#### Bước 3: Xáo Trộn & Luyện Tập

```
1. Sau khi học hết, click "🔀 Xáo trộn"
2. Học lại danh sách với thứ tự mới
3. Lặp lại cho đến khi ghi nhớ hết các từ
```

#### Bước 4: Theo Dõi Tiến Độ

```
1. Click "📊 Thống kê" để xem chi tiết
2. Nếu tỷ lệ < 100%, tiếp tục học
3. Nếu tỷ lệ = 100%, bạn đã hoàn thành! 🎉
```

## ⌨️ Phím Tắt Đầy Đủ

| Phím                 | Tác Vụ            |
| -------------------- | ----------------- |
| **Space**            | Ẩn/Hiện nghĩa     |
| **Arrow Right (→)**  | Từ tiếp theo      |
| **Arrow Left (←)**   | Quay lại từ trước |
| **Ctrl/Cmd + Enter** | Thêm từ mới nhanh |

## 🎯 Mẹo Học Hiệu Quả

### 1. **Kỹ Thuật Spaced Repetition** 🔄

- Học từ mới hôm nay
- Lặp lại ngày hôm sau
- Xáo trộn và học lại 2-3 ngày sau
- Tăng khoảng cách thời gian dần dần

### 2. **Nhóm Từ Theo Chủ Đề** 🏷️

- Tạo danh sách riêng cho mỗi chủ đề
- Ví dụ: Family, Food, Animals, Sports
- Học từng chủ đề một cách có hệ thống

### 3. **Phát Âm Chính Xác** 🔊

- Luôn click nút phát âm
- Lặp lại từ theo cách phát âm của AI
- Cải thiện kỹ năng nghe & nói

### 4. **Viết Câu Ví Dụ** ✍️

- Khi thấy nghĩa, cố gắng viết câu sử dụng từ đó
- Giúp nhớ lâu hơn

### 5. **Học Đều Đặn** ⏰

- 15 phút/ngày hiệu quả hơn 2 giờ một tuần
- Xác định thời gian cố định để học
- Tạo thói quen học tập

## 🛠️ Cấu Hình API Key

### Lấy API Key Từ Hugging Face

1. **Truy cập trang web**:

   - Mở https://huggingface.co/settings/tokens

2. **Đăng nhập/Đăng ký**:

   - Nếu chưa có tài khoản, nhấp "Sign up"
   - Nếu đã có, nhấp "Sign in"

3. **Tạo Token Mới**:

   - Click "New token"
   - Đặt tên (ví dụ: "quizlet-ai")
   - Chọn Role: "read"
   - Nhấp "Create token"

4. **Copy Token**:

   - Click vào token để copy
   - Dán vào file `.env.local`

5. **Lưu File**:
   ```
   HF_API_KEY=hf_xxxxxxxxxxxxxxxxxxxxxxxx
   ```

## 💾 Dữ Liệu Được Lưu

Toàn bộ dữ liệu được lưu **trên máy của bạn** (localStorage):

- ✅ Danh sách từ vựng
- ✅ Định nghĩa
- ✅ Ngày thêm
- ✅ Trạng thái ghi nhớ

**Không** có dữ liệu nào được gửi đến máy chủ (ngoại trừ yêu cầu AI).

## 🚀 Cài Đặt & Chạy

### Yêu Cầu

- Node.js 16+
- npm hoặc yarn

### Cài Đặt

```bash
cd quizlet-ai
npm install
```

### Chạy Phát Triển

```bash
npm run dev
# Mở http://localhost:3000
```

### Build Production

```bash
npm run build
npm start
```

## 📊 Thống Kê Ứng Dụng

- **Framework**: Next.js 16
- **Runtime**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **API**: Hugging Face (google/flan-t5-base)
- **Storage**: Browser LocalStorage

## 🐛 Xử Lý Vấn Đề

### API Key Không Hoạt Động

- ✔️ Kiểm tra file `.env.local` tồn tại
- ✔️ Kiểm tra API Key có đúng định dạng
- ✔️ Kiểm tra kết nối internet
- ✔️ Thử tạo API Key mới

### Từ Không Được Lưu

- ✔️ Kiểm tra bộ nhớ trình duyệt
- ✔️ Thử xóa cache trình duyệt
- ✔️ Kiểm tra chế độ ẩn danh

### Giao Diện Lỗi

- ✔️ F5 refresh trang
- ✔️ Xóa cache trình duyệt
- ✔️ Thử trình duyệt khác

## 💡 Gợi Ý Cải Tiến

- [ ] Thêm phát âm tự động
- [ ] Export danh sách thành PDF
- [ ] Import từ file CSV
- [ ] Chế độ thi thử
- [ ] So sánh từ với nhau
- [ ] Tìm kiếm nâng cao
- [ ] Share danh sách với bạn

## 📄 License

MIT License - Tự do sử dụng & sửa đổi

## 👋 Liên Hệ & Hỗ Trợ

Nếu có câu hỏi hoặc gợi ý, vui lòng tạo Issue.

---

**Happy Learning! 🎉 Chúc bạn học tiếng Anh hiệu quả!**
