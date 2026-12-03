# A LONG Đấu bò(s)

Game đấu trí bằng tiếng Việt dành cho người làm business. Anh Long gặp tám nhân vật ở một trại sữa hư cấu tại Bình Dương. Mỗi nhân vật mang đến một tình huống về làm việc với tech và chuyển đổi số.

Anh Long có ba mạng. Mỗi quyết định đúng được 100 điểm. Dùng chuột, chạm màn hình hoặc nhấn `1`–`3` để chọn. Mỗi ải có giải thích và một ghi chú áp dụng vào công việc. Tiến độ và kỷ lục lưu trên trình duyệt đang dùng.

## Chạy trên máy

Từ thư mục repo, chạy `python -m http.server 8000` rồi mở [localhost:8000](http://localhost:8000/).

## GitHub Pages

Trong **Settings → Pages**, chọn **Deploy from a branch**, nhánh **main** và thư mục **/(root)**. File `.nojekyll` cho phép GitHub Pages phục vụ trực tiếp các file tĩnh.

## Sửa nội dung

Chỉnh `stories.js` để cập nhật tình huống, lựa chọn hoặc phần giải thích. `game.js` xử lý lượt chơi và `style.css` định dạng giao diện.
