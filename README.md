# StudyHub · Học và ôn thi Việt–Anh

StudyHub giúp sinh viên năm hai đọc một khái niệm, thử với dữ liệu nhỏ, tự giải bài và chọn nội dung cần ôn dựa trên lỗi vừa mắc. Bạn có thể dùng ngay trên máy cá nhân. Giao diện có hai ngôn ngữ, bốn khu vực học và năm bộ tiến độ riêng.

![Tổng quan StudyHub với bài học tiếp theo, mục tiêu tuần và năm môn học](docs/overview.png)

## Chạy trên máy của bạn

Dùng **Node.js 24**, npm và Chromium hoặc trình duyệt hiện đại hỗ trợ Web Workers, WebAssembly và localStorage. Phòng Java cần thêm môi trường Linux mô tả bên dưới.

```bash
git clone --branch codex/study-website https://github.com/nguyenlong26670-ctrl/webhus.git
cd webhus
npm ci
npm run dev
```

Nếu đã có repo trong Codex Cloud, vào thư mục `/workspace/webhus` và chạy từ bước `npm ci`. Mở địa chỉ Vite in ra trong terminal. Cổng mặc định là **3000**. Ứng dụng dùng định tuyến bằng dấu #. Có thể tải lại ngay tại bài đang mở. Không cần API key, tài khoản hay máy chủ cơ sở dữ liệu.

Để kiểm tra bản build, dừng máy chủ phát triển bằng Ctrl+C rồi chạy hai lệnh sau.

```bash
npm run build
npm start
```

`npm start` chạy Vite preview kèm API Java để kiểm tra bản build trên máy cá nhân. Nếu chỉ phục vụ thư mục `dist/` dưới dạng tệp tĩnh, các trang đọc, SQL, thẻ ôn, mô phỏng và đề thi vẫn chạy. Phần biên dịch Java cần tuyến `POST /api/java` trên cùng máy chủ.

### Phòng Java 21

Cấu hình đã kiểm tra là Linux x86-64, OpenJDK 21 có mô-đun `jdk.compiler`, Bubblewrap có tùy chọn `--as-pid-1`, `prlimit` của util-linux và quyền tạo user namespace. Dùng tài khoản thông thường. Kiểm tra các công cụ bằng các lệnh sau.

```bash
java --version
java --list-modules
bwrap --version
prlimit --version
```

Trên Ubuntu 24.04 hoặc Debian có gói tương ứng, cài `openjdk-21-jdk-headless`, `bubblewrap` và `util-linux`. Trình chạy tìm Java ở `/usr/lib/jvm/default-java`. Nếu OpenJDK 21 ở vị trí khác, đặt biến `STUDY_JDK` trỏ tới thư mục có `bin/java` trước khi chạy Vite hoặc kiểm thử.

```bash
export STUDY_JDK=/usr/lib/jvm/java-21-openjdk-amd64
npm test
```

Khi hệ thống báo `Creating new namespace failed`, kiểm tra quyền tạo namespace, phiên bản Bubblewrap và giới hạn tiến trình. Dùng máy Linux hỗ trợ cô lập để chạy phần Java. Trình chạy dừng khi không tạo được môi trường cô lập.

## Một buổi học thử

1. Từ **Tổng quan → Cơ sở dữ liệu**, mở **SQL · JOIN**. Xem câu hỏi ba khách, ba đơn, bốn dòng. Bấm **Luyện tập** ở cuối phần giải thích để lưu trạng thái đã đọc.
2. Trong sơ đồ, chọn An rồi Chi. Dự đoán số dòng của INNER JOIN và LEFT JOIN. Bấm **Chạy thử** với mã có sẵn. So sánh kết quả mong đợi rồi thay INNER bằng LEFT. Chú ý hai mã đơn của An và dòng NULL của Chi.
3. Mở **Vận dụng** và thử bài giữ mọi khách nhưng chỉ đính kèm đơn đã thanh toán. Khi sai, đọc lời giải, quay lại phần kiến thức hoặc chọn **Câu tương tự**.
4. Vào **Tiến độ → Ôn lại** để sửa câu sai. Chọn biểu tượng đánh dấu ở **Bài tập** để lưu câu khó. **Lịch sử** hiển thị cả lượt làm trước.
5. Chọn **Thuật ngữ → Ôn nhanh** để tự nhớ trước khi lật đáp án. Mỗi phiên có tối đa 10 thẻ, ưu tiên thẻ đến hạn rồi thẻ mới. Chọn **Ôn lại sau 10 phút** hoặc **Đã nhớ**. Các lần nhớ liên tiếp đặt lịch sau 1, 3, 7, 14 và 30 ngày. Xem thẻ đến hạn từ Tổng quan hoặc Thuật ngữ.
6. Khi ôn thi, chọn một môn và một chuyên đề hoặc toàn bộ bài đã có. Đề mô phỏng gồm 4 hoặc 8 câu từ ngân hàng, đảo thứ tự và có đồng hồ. Thời gian tiếp tục trôi khi rời trang. Mở lại sau hạn sẽ tự chấm, tính câu bỏ trống là sai và đưa lỗi về đúng kỹ năng.

Dùng **VI / EN** để đổi ngôn ngữ trong lúc nhập mã hoặc làm đề. Trên điện thoại, mở menu ở góc trên và dùng **Mục lục môn học** để chuyển chương. Có thể dùng Tab, Enter, phím mũi tên cho các nhóm lựa chọn và Escape để đóng hộp thoại.

## Phạm vi học liệu

Có **42 chuyên đề và 42 thẻ ôn**, trong đó **10 bài đầy đủ** có giải thích, ví dụ từng bước, lỗi thường gặp, 4 câu hỏi, một bài thực hành và hai nguồn đọc. Ngân hàng có **40 câu trắc nghiệm và 10 bài thực hành**. Java và OOP dùng chung khu vực trên lộ trình, có liên kết bài qua lại và được tính riêng.

| Môn | Bài đầy đủ | Hoạt động có thể thử |
| --- | --- | --- |
| Cơ sở dữ liệu | SQL JOIN, GROUP BY | Chọn khách trên ERD, chạy SQLite, kiểm tra NULL, khách trùng tên và số đơn |
| Cấu trúc dữ liệu & Giải thuật | Tìm kiếm nhị phân, Stack và dấu ngoặc | Dự đoán bước theo left/mid/right, đổi đầu vào, cài đặt Java và thử ca biên |
| Java | Danh sách rỗng, HashMap đếm tần suất | Sửa lỗi, chạy phương thức với từng danh sách, kiểm tra khóa vắng |
| OOP | Đóng gói điểm số, đa hình tính phí | Bảo vệ bất biến, thay chính sách và quãng đường, cài đặt Express |
| Xác suất & Thống kê | Xác suất có điều kiện, khoảng tin cậy 95% | Đọc bảng chéo, tính và diễn giải kết quả, mô phỏng 500 mẫu, xem 20 khoảng đầu |

**32 chuyên đề còn ở dạng lộ trình và thẻ ngắn** có mục tiêu, ví dụ hỏi đáp và liên kết kiến thức nền.

- **Database** gồm mô hình quan hệ, khóa và ràng buộc, ERD, SELECT, chuẩn hóa, chỉ mục, giao dịch.
- **DSA** gồm độ phức tạp, mảng, danh sách liên kết, bảng băm, cây, sắp xếp, duyệt đồ thị.
- **Java** gồm kiểu dữ liệu, điều khiển luồng, phương thức, mảng và chuỗi, ngoại lệ, gỡ lỗi và kiểm thử.
- **OOP** gồm lớp và đối tượng, trừu tượng, kế thừa, đa hình, phân chia trách nhiệm.
- **Xác suất & Thống kê** gồm biến cố, Bayes, biến ngẫu nhiên, phân phối, lấy mẫu, ước lượng, kiểm định giả thuyết.

Đây là lộ trình tham khảo. Proxy Cloud trả HTTP 403 khi kết nối đến somethink.top. Cần đề cương đúng kỳ, cách đánh giá, ngưỡng điểm, lab và đề mẫu của trường để xác nhận thứ tự chương và gắn nhãn **Trên lớp**. Xem danh mục đối chiếu, tình trạng truy cập và từng mục đã đọc trong [hồ sơ nguồn](docs/sources.md).

## Hiểu kết quả của bạn

- **Tổng quan** hiển thị số bài đã đọc trên tổng số bài đầy đủ. Một ngày được ghi nhận khi đánh dấu bài đã đọc, tự đánh giá thẻ hoặc nộp bài. Mục tiêu tuần có thể chỉnh từ 1 đến 7 ngày.
- **Tiến độ** dùng kết quả gần nhất của từng hoạt động. Mỗi bài có 5 hoạt động, mỗi hoạt động đúng đóng góp 20 điểm phần trăm. Kỹ năng có lỗi được ưu tiên ôn lại. Mức **Vững** cần ít nhất 80% và không còn lỗi chưa sửa. Số bài thực hành đạt tính các bài đã từng qua mọi ca kiểm thử. Đây là chỉ báo tự học trên ngân hàng hiện có.
- **Ôn thi → Tính điểm A+** cho nhập thang 4, 10 hoặc 100, ngưỡng đích, tên thành phần, trọng số và điểm. Mỗi môn lưu riêng. Thay các trọng số ví dụ bằng quy định môn học. Tổng phải bằng 100%. Ô trống là phần chưa có điểm, số 0 là điểm đã biết.

Điểm trung bình có trọng số cần đạt ở phần còn lại bằng `(ngưỡng − tổng điểm đã có × tỷ trọng tương ứng) / tổng tỷ trọng còn lại`. Ví dụ, ngưỡng 9/10, điểm quá trình 10 chiếm 20%, giữa kỳ 9 chiếm 30%, cuối kỳ 50%. Điểm cần đạt là `(9 − 10 × 0.2 − 9 × 0.3) / 0.5 = 8.6`. Công cụ làm tròn lên hai chữ số và báo khi mục tiêu vượt mức tối đa. Nếu môn có điều kiện điểm liệt, điểm cộng hoặc quy tắc làm tròn riêng, cần đối chiếu thêm với quy định đó.

### Lưu dữ liệu và giới hạn thực hành

- Dữ liệu cá nhân nằm trong localStorage của trình duyệt ở khóa `studyhub-v1`. Đổi tên miền, cổng, trình duyệt hoặc thiết bị sẽ dùng vùng lưu khác. Xóa dữ liệu trang làm mất lịch sử. Bản cá nhân dùng một hồ sơ trên cùng trình duyệt.
- SQL chạy trong Web Worker riêng với SQLite WebAssembly và dữ liệu mẫu mới mỗi lần. Cho phép một SELECT, tối đa 2.000 ký tự, 50 dòng, 10 cột và 3 giây. Hai bộ dữ liệu kiểm tra cả số lần lặp và giá trị theo thứ tự cột, bỏ qua thứ tự dòng và bí danh cột.
- Mã Java gửi đến API cùng nguồn. Nhập thành viên của lớp Main, có sẵn `import java.util.*`. Mỗi lần biên dịch và chạy dùng Bubblewrap riêng, tách mạng, thư mục tạm và giới hạn quyền. Giới hạn gồm 5.000 ký tự, 64 MiB heap, 5 giây CPU mỗi pha và 2 yêu cầu đồng thời mỗi máy chủ. Mã và tệp lớp tạm được dọn sau khi chạy. Các ca chấm đầu ra hỗ trợ tự học. Việc đánh giá thiết kế, độ phức tạp và tính đúng trên mọi đầu vào vẫn cần đọc mã.
- Mô phỏng thống kê dùng tổng thể chuẩn với trung bình 30 phút và độ lệch chuẩn đã biết 10 phút. Có thể đổi cỡ mẫu từ 5 đến 100. Tần suất bao phủ dao động theo mỗi lần lấy mẫu.

## Kiểm thử và phát triển

```bash
npm test
npm run build
```

Bộ test Node kiểm tra dữ liệu song ngữ, đáp án mẫu, lỗi Java, giới hạn tài nguyên, nhắc ôn, chấm đề và tính điểm. Kiểm thử giao diện sử dụng Python Playwright và Chromium. Khởi động Vite trong một terminal, sau đó chạy trong terminal khác tại thư mục dự án.

```bash
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

Nếu đã có Playwright và Chromium trong PATH, chỉ cần chạy lệnh cuối. Bộ kiểm thử mặc định dùng cổng 3000. Biến `STUDY_URL` nhận địa chỉ gốc của máy chủ khác, có dấu gạch chéo cuối. Mỗi lượt dùng hồ sơ mới với chiều rộng 1366 và 390 px.

| Tệp | Vai trò |
| --- | --- |
| [catalog.js](src/catalog.js) và [lessons.js](src/lessons.js) | Môn học, quan hệ tiên quyết, nội dung, ví dụ và bài liên quan |
| [sources.js](src/sources.js) và [recall.js](src/recall.js) | Liên kết học liệu, câu hỏi ôn và lịch lặp lại |
| [questions.js](src/questions.js) và [scoring.js](src/scoring.js) | Trắc nghiệm, lời giải, tính điểm yêu cầu và chấm đề |
| [Labs.jsx](src/Labs.jsx) và [Models.jsx](src/Models.jsx) | Công cụ thực hành và mô hình tương tác |
| [sql.worker.js](src/sql.worker.js), [java.js](src/java.js) và [java.mjs](scripts/java.mjs) | SQLite, đề và ca Java, tiến trình cô lập |
| [state.js](src/state.js) | Điều hướng, nhật ký học và lưu cục bộ |
| [tests/](tests/) | Kiểm thử Node và luồng trình duyệt |

Khi mở rộng một chuyên đề, giữ mã định danh ổn định để bảo toàn lịch sử. Gắn mã bài vào mục tương ứng trong catalog, thêm nội dung Việt–Anh theo mẫu `Việt¦English`, hai nguồn đọc, bốn câu hỏi và phòng thực hành. Cập nhật kiểm thử về số bài, thử cả hai ngôn ngữ và xác minh bài hiện trong lộ trình, ngân hàng và tiến độ.
