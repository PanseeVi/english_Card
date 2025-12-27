# 🎬 Demo Visual - Mini Quizlet AI v2.0

## 📱 Giao Diện Ứng Dụng

### 1️⃣ Trang Khởi Động (Empty State)

```
┌─────────────────────────────────────┐
│  🎓 Mini Quizlet AI                 │
│  Học từ vựng tiếng Anh bằng AI      │
├─────────────────────────────────────┤
│                                     │
│   ┌─────────────────────────────┐   │
│   │ Nhập từ tiếng Anh (vd: ...)│   │
│   │                             │   │
│   │  [✨ Thêm từ bằng AI]       │   │
│   │                             │   │
│   │ Nhấn Enter để thêm từ       │   │
│   └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
```

### 2️⃣ Trang Học Flashcard (Learning View)

```
┌─────────────────────────────────────────┐
│  🎓 Mini Quizlet AI                     │
│  📚 10 từ  |  ✅ 7 đã học              │
│  ████████░░ 70%                        │
├─────────────────────────────────────────┤
│                                         │
│   Từ 3/10                              │
│   ┌─────────────────────────────────┐   │
│   │                                 │   │
│   │        Beautiful                │   │
│   │       ✅ Đã học                 │   │
│   │           🔊                    │   │
│   │                                 │   │
│   │     Nhấn Space để hiện nghĩa    │   │
│   └─────────────────────────────────┘   │
│                                         │
│  [👁️ Hiện] [←] [→] [🗑️]               │
│  [🔀 Xáo trộn] [📊 Thống kê]         │
│                                         │
│  ┌────────────────────────────────┐    │
│  │ Thêm từ mới (Ctrl+Enter)  [➕]│    │
│  └────────────────────────────────┘    │
│                                         │
│  [🔄 Xóa tất cả]                      │
│  10 từ đã lưu • ← → để chuyển ...     │
└─────────────────────────────────────────┘
```

### 3️⃣ Hiển Thị Nghĩa (Meaning Revealed)

```
┌─────────────────────────────────────────┐
│  🎓 Mini Quizlet AI                     │
│  📚 10 từ  |  ✅ 7 đã học              │
│  ████████░░ 70%                        │
├─────────────────────────────────────────┤
│                                         │
│   Từ 3/10                              │
│   ┌─────────────────────────────────┐   │
│   │        Beautiful                │   │
│   │           🔊                    │   │
│   │                                 │   │
│   │  ┌───────────────────────────┐  │   │
│   │  │ Tính từ: Đẹp, tuyệt vời   │  │   │
│   │  │ Ví dụ: She is beautiful.   │  │   │
│   │  │                             │  │   │
│   │  │ [✅ Đã ghi nhớ]            │  │   │
│   │  └───────────────────────────┘  │   │
│   │                                 │   │
│   │     Nhấn Space để ẩn            │   │
│   └─────────────────────────────────┘   │
│                                         │
│  [📖 Ẩn] [←] [→] [🗑️]                 │
│  [🔀 Xáo trộn] [📊 Thống kê]         │
│                                         │
│  ┌────────────────────────────────┐    │
│  │ Thêm từ mới (Ctrl+Enter)  [➕]│    │
│  └────────────────────────────────┘    │
│                                         │
│  [🔄 Xóa tất cả]                      │
│  10 từ đã lưu • ← → để chuyển ...     │
└─────────────────────────────────────────┘
```

### 4️⃣ Thống Kê Chi Tiết (Stats Panel)

```
┌─────────────────────────────────────────┐
│  🎓 Mini Quizlet AI                     │
│  📚 10 từ  |  ✅ 7 đã học              │
│  ████████░░ 70%                        │
├─────────────────────────────────────────┤
│                                         │
│   [Flashcard content...]                │
│                                         │
│  [Actions...]                           │
│                                         │
│  [🔄 Xóa tất cả]                      │
│                                         │
│  ┌──────────────────────────────┐      │
│  │ 📊 Thống kê học tập          │      │
│  ├──────────────────────────────┤      │
│  │ Tổng từ vựng:  10            │      │
│  │ Đã ghi nhớ:    7             │      │
│  │ Tỷ lệ hoàn thành: 70%       │      │
│  │ Còn lại:       3             │      │
│  └──────────────────────────────┘      │
│                                         │
│  10 từ đã lưu • ← → để chuyển ...     │
└─────────────────────────────────────────┘
```

## 🎨 Màu Sắc & Thiết Kế

### Bảng Màu

```
├─ Header Gradient
│  ├─ Start: #667eea (Tím nhạt)
│  └─ End:   #764ba2 (Tím đậm)
│
├─ Background Gradient
│  ├─ Start: #f5f7fa (Xanh nhạt)
│  └─ End:   #c3cfe2 (Xanh dương nhạt)
│
├─ Button Colors
│  ├─ Primary:  #3b82f6 (Xanh lam)
│  ├─ Success:  #10b981 (Xanh lá)
│  ├─ Warning:  #f97316 (Cam)
│  └─ Danger:   #ef4444 (Đỏ)
│
└─ Text Colors
   ├─ Heading: #1f2937 (Đen ghi)
   ├─ Body:    #374151 (Xám đậm)
   └─ Light:   #9ca3af (Xám nhạt)
```

### Cấu Trúc Layout

```
┌─────────────────────────────────────┐
│          HEADER (gradient)          │  ← Background: linear-gradient(...)
│  Title + Stats + Progress Bar      │     Padding: 25px
│                                    │     Color: white
├─────────────────────────────────────┤
│                                    │
│     CARD (white with shadow)       │  ← Background: #fff
│     ┌──────────────────────────┐   │     Border-radius: 16px
│     │  Word Section            │   │     Padding: 28px
│     │  Large Title + Icons     │   │     Box-shadow: 0 12px 24px
│     └──────────────────────────┘   │
│     ┌──────────────────────────┐   │
│     │  Meaning Section         │   │  ← Animation: slideIn 0.3s
│     │  (khi hiển thị)          │   │
│     └──────────────────────────┘   │
│                                    │
├─────────────────────────────────────┤
│                                    │
│  ACTIONS GRID (4 columns)         │  ← gridTemplateColumns: 1fr 1fr 1fr 1fr
│  [Button] [Button] [Button] [Button]  Hover: translateY(-2px)
│                                    │
├─────────────────────────────────────┤
│                                    │
│  SECONDARY ACTIONS GRID (2 columns) │ ← gridTemplateColumns: 1fr 1fr
│  [Button] [Button]                  │
│                                    │
├─────────────────────────────────────┤
│                                    │
│  INPUT SECTION (flex)              │  ← display: flex
│  [Input field    ] [Button]         │     gap: 10px
│                                    │
├─────────────────────────────────────┤
│                                    │
│  FOOTER                            │  ← text-align: center
│  [Danger Button]                   │     padding-top: 15px
│  [Stats Panel - optional]         │     border-top: 2px
│  [Hint text]                      │
│                                    │
└─────────────────────────────────────┘
```

## ⌨️ Keyboard Shortcuts Flow

```
User Input          Action              Result
─────────────────────────────────────────────────────
Space               Toggle meaning      ✅ Meaning appear/disappear
→ (Arrow Right)     Next word           ✅ Index +1, reset showMeaning
← (Arrow Left)      Previous word       ✅ Index -1, reset showMeaning
Ctrl+Enter          Add word            ✅ New word added (via API)
```

## 🎬 Animation Sequences

### Ứng Dụng Khởi Động

```
1. Load page (0s)
2. Fade in container (0-0.3s)
3. Header appears (0.1-0.4s)
4. Card slides up (0.2-0.6s)
5. Ready for interaction (0.6s)
```

### Hiển Thị Nghĩa

```
1. User presses Space
2. Meaning div appears (slideIn animation)
3. Duration: 0.3s ease-out
4. Opacity: 0 → 1
5. Transform: translateY(-10px) → translateY(0)
```

### Xáo Trộn

```
1. User clicks "🔀 Xáo trộn"
2. List shuffles (no animation, instant)
3. Index resets to 0
4. showMeaning = false
5. Card shows first word with slideUp animation
```

### Click Button

```
1. User hovers button (0s)
2. Button transforms up & shadow increases (0.2s)
3. User clicks (0.2s)
4. Button scales back (0.2s)
5. Action executes
```

## 📊 Statistics Panel Animation

```
1. User clicks "📊 Thống kê"
2. showStats = true
3. Panel appears below footer
4. Opacity: 0 → 1 (0.3s)
5. Shows:
   - Tổng từ vựng: X
   - Đã ghi nhớ: Y
   - Tỷ lệ hoàn thành: Z%
   - Còn lại: X-Y
```

## 🔄 State Flow Diagram

```
                     ┌──────────────┐
                     │  Start: 0 từ │
                     └──────┬───────┘
                            │
                            ▼
                    ┌──────────────────┐
                    │ Nhập từ + Enter   │
                    └──────┬───────────┘
                           │
                           ▼
        ┌──────────────────────────────────┐
        │ API Generate (AI tạo định nghĩa) │
        └──────┬───────────────────────────┘
               │
               ▼
        ┌──────────────────┐
        │ Thêm vào list    │
        │ list = [...]     │
        └──────┬───────────┘
               │
               ▼
        ┌──────────────────┐
        │ Hiển thị card    │
        │ current = list[0]│
        └──────┬───────────┘
               │
               ├─────────────────────────────────┐
               │                                 │
               ▼                                 ▼
        ┌─────────────────┐            ┌──────────────────┐
        │ Bấm Space       │            │ Bấm → hoặc ←    │
        │ showMeaning = ! │            │ index = (i ±1)  │
        └─────────────────┘            └──────────────────┘
               │
               ▼
        ┌─────────────────┐
        │ Bấm "Đã ghi nhớ"│
        │ reviewed.add(w) │
        └─────────────────┘
               │
               ▼
        ┌─────────────────┐
        │ Xáo trộn "🔀"    │
        │ list.shuffle()  │
        │ index = 0       │
        └─────────────────┘
               │
               ▼
        ┌─────────────────┐
        │ Xem "📊 Thống kê"│
        │ showStats = !   │
        └─────────────────┘
```

## 🎯 Responsive Breakpoints

```
Mobile (< 600px)
├─ Container width: 100%
├─ Padding: 15px
├─ Font sizes: -2px
├─ Button grid: 2x2
└─ Card padding: 20px

Tablet (600px - 1024px)
├─ Container width: 90%
├─ Padding: 20px
├─ Font sizes: default
├─ Button grid: 4x1
└─ Card padding: 24px

Desktop (> 1024px)
├─ Container width: 700px
├─ Padding: 20px
├─ Font sizes: default
├─ Button grid: 4x1
└─ Card padding: 28px
```

---

**Visual Demo Hoàn Thành! 🎨**

Mini Quizlet AI giờ có giao diện:
✅ Hiện đại & chuyên nghiệp
✅ Responsive & Mobile-friendly
✅ Smooth animations
✅ Clear visual hierarchy
✅ Good color contrast
✅ Intuitive UX flow
