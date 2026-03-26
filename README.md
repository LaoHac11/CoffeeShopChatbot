# Health - Trang landing đồ uống tốt cho sức khỏe

Kho lưu trữ này chứa mã nguồn cho trang landing "Health" — một SPA (React + TypeScript) với các chức năng thương mại điện tử và chatbot hỗ trợ khách hàng.

**Hướng dẫn nhanh (tiếng Việt)**

**Yêu cầu:**
- Node.js (phiên bản LTS) và `npm` đã được cài đặt.

**Cài đặt và chạy ứng dụng (phổ biến):**
1. Mở terminal và vào thư mục gốc của dự án (thư mục chứa `index.html`).
2. Cài đặt các phụ thuộc:

```
npm install
```

3. Cài Vite (nếu chưa có trong dự án):

```
npm install vite --save-dev
```

4. Chạy chế độ phát triển:

```
npm run dev
```

Sau khi lệnh chạy, mở trình duyệt vào địa chỉ được in ra trong terminal (thường là `http://localhost:5173`). Ứng dụng sẽ tự động reload khi bạn chỉnh sửa mã nguồn.

**Cấu hình biến môi trường (nếu dùng chatbot / API):**
- Tạo file `.env.local` ở thư mục gốc (nếu cần). Thêm biến môi trường bắt đầu bằng `VITE_` để Vite đưa vào mã phía client.

Ví dụ:

```
VITE_API_KEY=YOUR_GEMINI_API_KEY
```

Trong mã nguồn, biến sẽ được truy cập bằng `import.meta.env.VITE_API_KEY`.

**Ghi chú:**
- Nếu dự án đã có script `dev` trong `package.json`, dùng `npm run dev`. Nếu muốn chạy tạm thời Vite mà không cài, có thể dùng `npx vite`.

Nếu cần, mình có thể bổ sung thêm hướng dẫn chạy production, build hoặc cách cấu hình môi trường tiếp theo.
# CoffeeProject
