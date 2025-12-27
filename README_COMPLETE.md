# 🎓 Mini Quizlet AI

**Một ứng dụng web hiện đại để học từ vựng tiếng Anh bằng AI**

[![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2.3-61dafb?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

## 🌟 Tính Năng Chính

- ✅ **AI Powered**: Sử dụng Hugging Face API (Google Flan-T5) để tạo định nghĩa & ví dụ tự động
- 🎯 **Flashcard Learning**: Học từ vựng dạng flashcard hiệu quả với Space bar
- 🔊 **Text-to-Speech**: Phát âm tiếng Anh bằng trình duyệt (Web Speech API)
- 💾 **Local Storage**: Tất cả dữ liệu được lưu trên máy (không có cloud)
- 📊 **Thống Kê Học Tập**: Theo dõi tiến độ học tập real-time
- 🔀 **Xáo Trộn Từ**: Học theo thứ tự ngẫu nhiên để tăng hiệu quả
- ✅ **Ghi Nhớ Từ**: Đánh dấu từ đã học và theo dõi từng từ
- ⌨️ **Phím Tắt**: Điều khiển toàn bộ ứng dụng bằng bàn phím
- 🎨 **Giao Diện Modern**: Gradient đẹp, hiệu ứng hoạt hình mượt, Dark Mode
- 📱 **Responsive**: Hoạt động tốt trên mọi thiết bị (desktop, tablet, mobile)

## 🚀 Hướng Dẫn Cài Đặt

### Yêu Cầu

- Node.js 16 trở lên
- npm hoặc yarn
- Hugging Face API Key (miễn phí)

### 1️⃣ Clone/Tải Dự Án

```bash
git clone https://github.com/yourusername/quizlet-ai.git
cd quizlet-ai
```

### 2️⃣ Cài Đặt Dependencies

```bash
npm install
# hoặc
yarn install
```

### 3️⃣ Cấu Hình API Key

**Tạo file `.env.local`:**

```bash
HF_API_KEY=your_hugging_face_api_key_here
```

**Cách lấy API Key:**

1. Truy cập: https://huggingface.co/settings/tokens
2. Đăng nhập hoặc tạo tài khoản miễn phí
3. Click "New token" → Đặt tên → Chọn "read" → "Create token"
4. Copy token và dán vào `.env.local`

### 4️⃣ Chạy Ứng Dụng

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt của bạn.

## 📖 Cách Sử Dụng

### Thêm Từ Vựng

```
1. Nhập từ tiếng Anh (ví dụ: "beautiful")
2. Nhấn Enter hoặc click "✨ Thêm từ bằng AI"
3. Chờ AI tạo định nghĩa (3-5 giây)
4. Từ được thêm vào danh sách
```

### Học Flashcard

```
1. Xem từ tiếng Anh
2. Cố gắng nhớ nghĩa
3. Nhấn Space hoặc click "👁️ Hiện" để xem nghĩa
4. Click "✅ Đã ghi nhớ" nếu đã nhớ
5. Nhấn → hoặc click "Tiếp theo" để học từ tiếp theo
```

### Xáo Trộn & Luyện Tập

```
1. Click "🔀 Xáo trộn" để học theo thứ tự mới
2. Lặp lại học cho đến khi ghi nhớ hết
3. Click "📊 Thống kê" để xem tiến độ
```

## ⌨️ Phím Tắt

| Phím                 | Tác Vụ            |
| -------------------- | ----------------- |
| **Space**            | Ẩn/Hiện nghĩa     |
| **→**                | Từ tiếp theo      |
| **←**                | Quay lại từ trước |
| **Ctrl/Cmd + Enter** | Thêm từ mới       |

## 🎨 Giao Diện

### Light Mode

```
┌─────────────────────────────┐
│ 🎓 Mini Quizlet AI          │
│ 📚 10 từ | ✅ 7 đã học       │
│ ████████░░ 70%              │
├─────────────────────────────┤
│                             │
│        Beautiful            │
│        🔊                   │
│                             │
│ Tính từ: Đẹp, tuyệt vời     │
│ Ví dụ: She is beautiful.    │
│                             │
│ ✅ Đã ghi nhớ               │
├─────────────────────────────┤
│ 👁️ Hiện | ← | → | 🗑️         │
│ 🔀 Xáo trộn | 📊 Thống kê  │
└─────────────────────────────┘
```

### Dark Mode

- Tự động theo chế độ hệ thống
- Chuyển đổi mượt mà

## 📊 Thống Kê Học Tập

- **Tổng từ vựng**: Số từ bạn đã thêm
- **Đã ghi nhớ**: Số từ đã đánh dấu
- **Tỷ lệ hoàn thành**: % từ đã học
- **Còn lại**: Số từ chưa học

## 💡 Mẹo Học Hiệu Quả

1. **Học 15 phút/ngày** - Tốt hơn 2 giờ một tuần
2. **Xáo trộn thường xuyên** - Ngăn chặn học máy móc
3. **Phát âm từng từ** - Cải thiện kỹ năng nghe
4. **Ghi nhớ từng từ** - Theo dõi tiến độ cụ thể
5. **Lặp lại sau 1, 3, 7 ngày** - Spaced Repetition

## 🛠️ Công Nghệ Sử Dụng

| Công Nghệ        | Phiên Bản | Mục Đích        |
| ---------------- | --------- | --------------- |
| Next.js          | 16.1.1    | React Framework |
| React            | 19.2.3    | UI Library      |
| TypeScript       | 5         | Type Safety     |
| Tailwind CSS     | 4         | Styling         |
| Hugging Face API | -         | AI Service      |
| Web Speech API   | -         | Text-to-Speech  |

## 📁 Cấu Trúc Dự Án

```
quizlet-ai/
├── app/
│   ├── api/
│   │   └── generate-vocab/
│   │       └── route.js          # API route
│   ├── page.tsx                  # Main page
│   ├── layout.tsx                # Layout
│   └── globals.css               # Global styles
├── public/                        # Static files
├── package.json                  # Dependencies
├── next.config.ts                # Next.js config
├── tsconfig.json                 # TypeScript config
├── README.md                      # This file
├── GUIDE.md                       # User guide
├── FEATURES.md                    # Feature list
└── .env.local                     # Environment variables
```

## 🔒 Bảo Mật & Quyền Riêng Tư

- ✅ Tất cả dữ liệu được lưu **cục bộ** trên máy bạn
- ✅ Không có dữ liệu nào được gửi đến máy chủ (ngoại trừ yêu cầu AI)
- ✅ Không có quảng cáo, theo dõi hoặc analytics
- ✅ Mã nguồn mở 100%

## 🐛 Xử Lý Vấn Đề

### API Key Không Hoạt Động

```bash
# Kiểm tra:
1. File .env.local tồn tại
2. API Key đúng định dạng
3. Kết nối internet hoạt động
4. Tạo API Key mới nếu cần
```

### Từ Không Được Lưu

```bash
# Giải pháp:
1. Kiểm tra bộ nhớ trình duyệt
2. Xóa cache (Ctrl+Shift+Delete)
3. Tắt chế độ ẩn danh
```

### Giao Diện Lỗi

```bash
# Cách khắc phục:
1. F5 refresh trang
2. Xóa cache trình duyệt
3. Thử trình duyệt khác (Chrome, Firefox, Safari)
```

## 📝 Tệp Tài Liệu

| Tệp           | Nội Dung                      |
| ------------- | ----------------------------- |
| `README.md`   | Tổng quan dự án (tập tin này) |
| `GUIDE.md`    | Hướng dẫn sử dụng chi tiết    |
| `FEATURES.md` | Danh sách tính năng & roadmap |
| `.env.local`  | Cấu hình API Key              |

## 🚀 Build & Deploy

### Build Production

```bash
npm run build
npm start
```

### Deploy Trên Vercel (Khuyến Nghị)

```bash
# 1. Push code lên GitHub
git push origin main

# 2. Truy cập: https://vercel.com
# 3. Click "New Project" → Import GitHub repo
# 4. Thêm .env.local variables
# 5. Deploy!
```

## 📈 Roadmap

- [ ] Export danh sách thành PDF
- [ ] Import từ CSV/Excel
- [ ] Tài khoản người dùng & đồng bộ cloud
- [ ] Chế độ thi thử
- [ ] Quizzes tương tác
- [ ] Leaderboard
- [ ] Cộng đồng & Chia sẻ

## 🤝 Đóng Góp

1. Fork dự án
2. Tạo branch mới (`git checkout -b feature/amazing`)
3. Commit thay đổi (`git commit -m 'Add amazing feature'`)
4. Push lên GitHub (`git push origin feature/amazing`)
5. Tạo Pull Request

## 📄 License

MIT License - Tự do sử dụng, sửa đổi và phân phối

```
Copyright (c) 2025 Mini Quizlet AI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
...
```

## 🙏 Cảm Ơn

- [Next.js](https://nextjs.org) - React Framework
- [Hugging Face](https://huggingface.co) - AI API
- [Tailwind CSS](https://tailwindcss.com) - Styling

## 📞 Liên Hệ

- 📧 Email: [your-email@example.com]
- 🐙 GitHub: [your-github-profile]
- 🐦 Twitter: [your-twitter]

## 🎉 Lời Cảm Ơn

Cảm ơn bạn đã sử dụng Mini Quizlet AI!  
Hy vọng nó giúp bạn học tiếng Anh hiệu quả hơn.

**Hãy bắt đầu học ngay hôm nay! 🚀📚**

---

<div align="center">

Made with ❤️ for English Learners  
Last Updated: December 2025

[⬆ Quay lại đầu](#-mini-quizlet-ai)

</div>
