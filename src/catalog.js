export function localize(text, lang) {
  if (typeof text !== 'string') return text
  const [vi, en] = text.split('¦')
  return lang === 'en' && en ? en : vi
}

export const subjects = [
  { id: 'db', name: 'Cơ sở dữ liệu¦Database', code: 'Database', color: '#447fe8', bg: '#edf5ff' },
  { id: 'dsa', name: 'Cấu trúc dữ liệu & Giải thuật¦Data Structures & Algorithms', code: 'DSA', color: '#8d60d3', bg: '#f5efff' },
  { id: 'java', name: 'Lập trình Java¦Java Programming', code: 'Java', color: '#ee7441', bg: '#fff1e8' },
  { id: 'oop', name: 'Lập trình hướng đối tượng¦Object-Oriented Programming', code: 'OOP', color: '#0aaa8b', bg: '#e4f8f0' },
  { id: 'stat', name: 'Xác suất & Thống kê¦Probability & Statistics', code: 'Statistics', color: '#e89d16', bg: '#fff6de' }
]

// The third field links a topic to a fully authored lesson.
const map = {
  db: [
    ['Mô hình quan hệ¦Relational model','Tách thực thể thành bảng. Mỗi hàng biểu diễn một bản ghi.¦Separate entities into tables. Each row represents one record.'],
    ['Khóa và ràng buộc¦Keys and constraints','Chọn khóa chính duy nhất, khác NULL và nối khóa ngoại tới khóa được tham chiếu.¦Choose a unique non-null primary key and link a foreign key to the referenced key.'],
    ['ERD','Vẽ quan hệ 1–N giữa khách và đơn, đặt khóa ngoại ở phía N.¦Draw a 1–N customer-order relationship and place the foreign key on the N side.'],
    ['SQL · SELECT','Chọn cột sau SELECT, nguồn sau FROM và lọc dòng bằng WHERE.¦Choose columns after SELECT, a source after FROM and filter rows with WHERE.'],
    ['SQL · JOIN','Dự đoán số dòng của phép nối khi một khóa lặp lại.¦Predict join cardinality with repeated keys.','join'],
    ['SQL · GROUP BY','Phân biệt lọc hàng và lọc nhóm, đếm đúng khi có NULL.¦Distinguish row and group filters and count correctly with NULL.','group'],
    ['Chuẩn hóa¦Normalization','Nhận ra phụ thuộc bắc cầu và tách thông tin lặp để đạt 3NF.¦Recognize transitive dependencies and split repeated data for 3NF.'],
    ['Chỉ mục · Index¦Index','Dùng cấu trúc tra cứu để giảm số dòng cần đọc, cân nhắc chi phí ghi.¦Use a lookup structure to reduce reads while accounting for write cost.'],
    ['Giao dịch¦Transactions','Nhóm các cập nhật liên quan, COMMIT khi thành công, ROLLBACK khi lỗi.¦Group related updates, COMMIT on success and ROLLBACK on failure.']
  ],
  dsa: [
    ['Độ phức tạp · Big O¦Complexity · Big O','Ước lượng mức tăng của số phép toán và bộ nhớ theo n.¦Estimate growth of operation count and memory as n increases.'],
    ['Mảng¦Arrays','Truy cập theo chỉ số từ 0 đến n − 1 với thời gian O(1).¦Access indices from 0 to n − 1 in O(1) time.'],
    ['Tìm kiếm¦Searching','Loại một nửa miền tìm kiếm sau mỗi lần so sánh.¦Eliminate half of the search range per comparison.','binary'],
    ['Danh sách liên kết¦Linked lists','Chèn nút bằng cách cập nhật liên kết mà không làm mất phần đuôi.¦Insert a node by rewiring links while preserving the tail.'],
    ['Stack & Queue','Chọn thứ tự LIFO hoặc FIFO khi xử lý tác vụ.¦Choose LIFO or FIFO for a processing order.','stack'],
    ['Bảng băm¦Hash tables','Ánh xạ khóa vào ô chứa và xử lý trường hợp đụng độ.¦Map keys to buckets and handle collisions.'],
    ['Cây¦Trees','Duyệt trung thứ tự cây tìm kiếm nhị phân để thu dãy tăng dần.¦Traverse a binary search tree in order to obtain sorted values.'],
    ['Sắp xếp¦Sorting','So sánh độ ổn định và bộ nhớ phụ của các thuật toán sắp xếp.¦Compare sorting algorithms by stability and auxiliary space.'],
    ['Duyệt đồ thị¦Graph traversal','Dùng BFS cho đường đi ít cạnh nhất, DFS để khám phá theo chiều sâu.¦Use BFS for the fewest edges and DFS for deep exploration.']
  ],
  java: [
    ['Kiểu dữ liệu¦Data types','Phân biệt kiểu nguyên thủy với tham chiếu, chú ý phép chia nguyên.¦Distinguish primitives from references and spot integer division.'],
    ['Điều khiển luồng¦Control flow','Dùng if để rẽ nhánh và vòng lặp có điều kiện dừng.¦Use if for branches and loops with a termination condition.'],
    ['Phương thức¦Methods','Xác định tham số, kiểu trả về và đường đi tới return.¦Identify parameters, return types and paths to return.'],
    ['Mảng và chuỗi¦Arrays and strings','Duyệt mảng bằng length, so sánh nội dung chuỗi với equals.¦Traverse arrays with length and compare strings with equals.'],
    ['Collections · List','Truy cập phần tử an toàn khi danh sách có thể rỗng.¦Safely access a potentially empty list.','list'],
    ['Generics · Map','Dùng tham số kiểu để đếm số lần xuất hiện theo khóa.¦Use type parameters to count occurrences by key.','map'],
    ['Ngoại lệ¦Exceptions','Phân biệt lỗi đầu vào dự đoán được và ngoại lệ cần xử lý.¦Separate predictable input errors from exceptional situations.'],
    ['Gỡ lỗi và kiểm thử¦Debugging and testing','Đọc stack trace và tạo ca kiểm thử tái hiện lỗi biên.¦Read a stack trace and reproduce a boundary failure in a test.']
  ],
  oop: [
    ['Lớp và đối tượng¦Classes and objects','Phân biệt bản mô tả lớp với từng thể hiện có trạng thái riêng.¦Distinguish a class from each instance with its own state.'],
    ['Đóng gói¦Encapsulation','Bảo vệ bất biến của đối tượng sau từng lần cập nhật.¦Protect object invariants after every change.','encap'],
    ['Trừu tượng¦Abstraction','Công bố hành vi cần thiết và giấu chi tiết triển khai.¦Expose required behavior and hide implementation details.'],
    ['Kế thừa¦Inheritance','Kiểm tra lớp con có dùng thay được cho lớp cha hay không.¦Check whether a subclass can substitute for its parent.'],
    ['Đa hình¦Polymorphism','Xác định phương thức ghi đè được chọn theo đối tượng thực khi chạy.¦Determine which override is selected at runtime.'],
    ['Interface & Composition','Ghép các đối tượng qua hợp đồng để thay đổi thuật toán tính phí.¦Compose objects via a contract to switch pricing algorithms.','ship'],
    ['Phân chia trách nhiệm¦Assigning responsibilities','Tách logic nghiệp vụ khỏi hiển thị và lưu trữ.¦Separate business rules from display and persistence.']
  ],
  stat: [
    ['Biến cố và xác suất¦Events and probability','Xác định không gian mẫu và giao của hai biến cố.¦Identify the sample space and intersection of two events.'],
    ['Xác suất có điều kiện¦Conditional probability','Chọn lại mẫu số khi biết một biến cố đã xảy ra.¦Choose a new denominator given an event.','cond'],
    ['Định lý Bayes¦Bayes’ theorem','Đảo chiều điều kiện bằng xác suất nền và quy tắc nhân.¦Reverse a condition using the base rate and multiplication rule.'],
    ['Biến ngẫu nhiên¦Random variables','Gán số cho kết quả và tính kỳ vọng có trọng số xác suất.¦Map outcomes to numbers and compute probability-weighted expectations.'],
    ['Phân phối¦Distributions','Phân biệt mô hình nhị thức đếm thành công và mô hình chuẩn liên tục.¦Distinguish binomial counts from continuous normal observations.'],
    ['Lấy mẫu¦Sampling','Lấy mẫu độc lập và nhận ra nguồn thiên lệch chọn mẫu.¦Sample independently and identify selection bias.'],
    ['Ước lượng¦Estimation','Dùng trung bình mẫu để ước lượng trung bình tổng thể.¦Use a sample mean to estimate the population mean.'],
    ['Khoảng tin cậy¦Confidence intervals','Đo mức bao phủ khi lặp lại việc lấy mẫu.¦Measure coverage over repeated sampling.','ci'],
    ['Kiểm định giả thuyết¦Hypothesis tests','Nêu H₀ trước khi xem dữ liệu và so sánh p-value với α.¦State H₀ before seeing data and compare the p-value to α.']
  ]
}
export const topics = Object.entries(map).flatMap(([sub, rows]) => rows.map(([title, goal, lesson], i) => ({
  id: sub + (i + 1), sub, number: i + 1, title, goal, lesson, prerequisite: i ? sub + i : null
})))
export const subject = id => subjects.find(item => item.id === id)
export const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('đ','d')
export const matches = (term, ...fields) => normalize(fields.join(' ')).includes(normalize(term.trim()))
