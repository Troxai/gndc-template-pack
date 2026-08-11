# GNDC Template Pack

Bộ template Remotion clone-ready gồm:

1. **GndcImage** — poster tin tức 4:5, `1024×1280`.
2. **GndcReel** — video dọc 9:16, `1080×1920 @ 30fps`.

Bản chia sẻ này chỉ chứa engine dựng hình/video. Nó **không chứa** token, Page ID, publisher Facebook/YouTube, lịch đăng, ledger, dữ liệu cá nhân hay asset GNDC có bản quyền.

## Yêu cầu

- Node.js 20 trở lên
- npm
- Chrome/Chromium do Remotion tự quản lý khi render

## Cài đặt

```bash
npm install
npm run dev
```

Remotion Studio sẽ hiển thị hai composition: `GndcImage` và `GndcReel`.

## 1. Render image 4:5

1. Chép ảnh vào `public/assets/`.
2. Chép logo PNG/SVG nền trong suốt vào `public/assets/`.
3. Sửa `examples/image.json`.
4. Chạy:

```bash
npm run render:image
```

Kết quả: `out/sample-image.png`.

### Schema image

```json
{
  "image": "assets/cover.jpg",
  "imagePosition": "center 35%",
  "logo": "assets/logo.png",
  "accentText": "ĐỊA DANH:",
  "headline": "ĐỊA DANH: Tiêu đề chính xác của câu chuyện",
  "cta": "Xem video tại bình luận",
  "brandColor": "#b30008"
}
```

`accentText` chỉ đổi màu khi nó nằm đúng đầu `headline`. Dùng `imagePosition` để giữ chủ thể trong crop.

## 2. Render video Reel 9:16

1. Chép ảnh cho từng cảnh vào `public/assets/`.
2. Sửa `examples/reel.json`.
3. Chạy:

```bash
npm run render:reel
```

Kết quả: `out/sample-reel.mp4`.

Reel tự tính thời lượng từ:

- `intro.durationSec`
- từng `scenes[].durationSec`
- `outro.durationSec`

Có thể thêm hoặc bớt scene trong JSON mà không sửa component.

### Cấu trúc nội dung khuyên dùng

```text
INTRO: hook có giọng/nội dung rõ
→ DỮ KIỆN 01
→ DỮ KIỆN 02
→ GÓC NHÌN (phân biệt với sự thật)
→ OUTRO/CTA
```

Bản template không kèm TTS, nhạc hoặc publisher để giữ tính portable và tránh credential. Có thể bổ sung `<Audio>` sau khi đã có file narration hợp pháp trong `public/assets/`.

## Kiểm tra

```bash
npm run verify
```

Lệnh này chạy typecheck, render PNG mẫu và render MP4 mẫu.

## Quy tắc an toàn nội dung

- Xác minh số liệu, tên riêng và nguồn trước khi render.
- Không biến nhận định thành dữ kiện.
- Không dùng ảnh khi chưa có quyền sử dụng.
- Không tự động publish. Hãy review file render trước.
- Không commit `.env`, token hoặc API key.

## Tùy biến thương hiệu

- Thay `logo` trong JSON.
- Thay `brand` và `brandColor` trong Reel JSON.
- Giữ chữ ngắn; poster tự giảm cỡ chữ theo độ dài nhưng headline quá dài vẫn khó đọc.
- Nếu phân phối công khai, hãy thay toàn bộ placeholder bằng asset của chính bạn.

## License

Phần mã nguồn trong gói template này được cấp theo giấy phép MIT. Tên thương hiệu, logo, hình ảnh, font và dữ liệu do người dùng thêm vào vẫn thuộc giấy phép/quyền của chủ sở hữu tương ứng.
