# 🎓 Mini Quizlet AI

Một ứng dụng web hiện đại để học từ vựng tiếng Anh, sử dụng AI để tự động tạo ra nghĩa tiếng Việt và câu ví dụ cho mỗi từ.

## ✨ Tính năng

- ✅ **AI Powered**: Sử dụng Hugging Face API để tạo nghĩa và câu ví dụ tự động
- 🎯 **Flashcard Learning**: Học từ vựng dạng flashcard hiệu quả
- 🔊 **Text-to-Speech**: Phát âm tiếng Anh bằng trình duyệt
- 💾 **Local Storage**: Lưu tất cả từ vựng trên máy của bạn
- ⌨️ **Keyboard Shortcuts**: Điều khiển toàn bộ ứng dụng bằng phím tắt
- 📱 **Responsive Design**: Hoạt động tốt trên mọi thiết bị
- 🎨 **Modern UI**: Giao diện đẹp và dễ sử dụng

## 🚀 Cách cài đặt

### 1. Clone hoặc tải dự án

```bash
# Hoặc tải file ZIP
cd quizlet-ai
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Cấu hình API Key

Tạo file `.env.local` trong thư mục gốc của dự án:

```bash
HF_API_KEY=your_hugging_face_api_key_here
```

**Cách lấy API Key:**

1. Truy cập https://huggingface.co/settings/tokens
2. Đăng nhập hoặc tạo tài khoản miễn phí
3. Tạo token mới với quyền "read"
4. Copy token và dán vào `.env.local`

### 4. Chạy ứng dụng

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt của bạn.

## ⌨️ Phím tắt

Khi học flashcard:

| Phím                | Tác vụ            |
| ------------------- | ----------------- |
| **Space**           | Ẩn/Hiện nghĩa     |
| **Arrow Right (→)** | Từ tiếp theo      |
| **Arrow Left (←)**  | Quay lại từ trước |
| **Ctrl + Enter**    | Thêm từ mới       |

## 📖 Cách sử dụng

### Thêm từ vựng mới

1. Nhập từ tiếng Anh vào ô input
2. Click **"✨ Thêm từ bằng AI"** hoặc nhấn **Enter**
3. Chờ AI tạo nghĩa (khoảng 3-5 giây)
4. Từ sẽ được thêm vào danh sách

### Học flashcard

1. Nhìn vào từ tiếng Anh
2. Cố gắng nhớ nghĩa
3. Nhấn **Space** để hiện nghĩa
4. Nhấn **→** để chuyển sang từ tiếp theo
5. Lặp lại cho đến khi nhớ hết

### Quản lý từ vựng

- Click **"🗑️ Xóa"** để xóa từ hiện tại
- Click **"🔄 Xóa tất cả"** để xóa toàn bộ danh sách (sẽ yêu cầu xác nhận)

## 💡 Mẹo hay

- Ứng dụng tự động lưu tất cả từ vựng vào `localStorage`, vì vậy dữ liệu của bạn không bao giờ bị mất ngay cả khi tắt trình duyệt
- Sử dụng phím tắt để học nhanh hơn
- Phát âm từ để cải thiện kỹ năng nghe
- Học thường xuyên, ít nhất 10-15 phút mỗi ngày để hiệu quả tối đa

## 🛠️ Công nghệ sử dụng

- **Next.js 16** - React Framework
- **React 19** - UI Library
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Hugging Face API** - AI Service
- **Web Speech API** - Text-to-Speech

## 📝 Lưu ý

- AI có thể không luôn tạo ra câu trả lời hoàn hảo, vì vậy hãy kiểm tra lại các định nghĩa nếu cần thiết
- Cần kết nối internet để sử dụng tính năng AI
- API miễn phí có giới hạn số lượng yêu cầu, vì vậy đừng spam thêm quá nhiều từ cùng lúc

## 🤝 Đóng góp

Nếu bạn muốn cải thiện dự án này, hãy:

1. Fork dự án
2. Tạo branch mới (`git checkout -b feature/improvement`)
3. Commit thay đổi (`git commit -m 'Add improvement'`)
4. Push lên branch (`git push origin feature/improvement`)
5. Tạo Pull Request

## 📄 License

MIT License - Bạn tự do sử dụng dự án này

## 👨‍💻 Tác giả

Mini Quizlet AI

---

**Hãy bắt đầu học từ vựng ngay bây giờ! 🚀**
