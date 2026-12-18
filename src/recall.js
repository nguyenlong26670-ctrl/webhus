import { topics } from './catalog.js'
import { lessons } from './lessons.js'

// The key is the topic identifier, independent of the selected language.
const prompts = {
  db1: [
    'Một lớp có 30 sinh viên với 4 thuộc tính mỗi người. Bảng sinh viên có bao nhiêu hàng và cột?¦A class has 30 students with 4 attributes each. How many rows and columns?',
    '30 hàng và 4 cột. Hàng là một sinh viên, cột là một thuộc tính như mã số.¦30 rows and 4 columns. A row is a student and a column is an attribute such as ID.',
  ],
  db2: [
    'Có thể dùng họ tên làm khóa chính của bảng sinh viên không?¦Would a full name make a reliable student primary key?',
    'Hai sinh viên có thể trùng tên. Dùng mã duy nhất và khác NULL. Bảng đăng ký môn dùng mã này làm khóa ngoại.¦Names can repeat. Use a unique non-null ID, referenced by a foreign key in enrollments.',
  ],
  db3: [
    'Một sinh viên học nhiều môn, một môn có nhiều sinh viên. Thiết kế mấy bảng?¦Many students take many courses. How many tables represent this?',
    'Ba bảng Student, Course và Enrollment. Khi mỗi cặp chỉ được đăng ký một lần, dùng (student_id, course_id) làm khóa chính của Enrollment.¦Three tables, Student, Course and Enrollment. If a pair can register only once, use (student_id, course_id) as the Enrollment primary key.',
  ],
  db4: [
    'Lấy tên sinh viên đạt ít nhất 9 điểm từ students(name, score).¦Select names with at least 9 points from students(name, score).',
    'SELECT name FROM students WHERE score >= 9. Dùng >= để giữ cả người đạt đúng 9.¦SELECT name FROM students WHERE score >= 9. Inclusive comparison keeps scores of exactly 9.',
  ],
  db5: [
    'Một khách có 3 đơn, một khách chưa mua. INNER và LEFT cho bao nhiêu dòng?¦One buyer has 3 orders, another has none. INNER and LEFT row counts?',
    'INNER cho 3. Với khách ở bên trái, LEFT cho 4 vì thêm một dòng có mã đơn NULL.¦INNER gives 3. With customers on the left, LEFT gives 4 by adding a NULL order ID.',
  ],
  db6: [
    'Vì sao COUNT(*) có thể lớn hơn COUNT(email)?¦Why can COUNT(*) exceed COUNT(email)?',
    'Với ba dòng có email là a, b, NULL, kết quả là 3 và 2. COUNT(email) bỏ qua NULL.¦With emails a, b, NULL the results are 3 and 2. COUNT(email) skips NULL.',
  ],
  db7: [
    'Đơn hàng có order_id → customer_id → address. Nếu address là địa chỉ hiện tại của khách, tách thế nào?¦An order has order_id → customer_id → address. How should the current customer address be stored?',
    'Giữ order_id và customer_id ở Orders, chuyển địa chỉ hiện tại sang Customers. Nếu cần địa chỉ giao tại thời điểm đặt thì đó là một sự kiện khác.¦Keep order_id and customer_id in Orders and current address in Customers. A historical delivery address is a different fact.',
  ],
  db8: [
    'Index (chỉ mục) có luôn làm hệ thống nhanh hơn?¦Does an index always speed up a system?',
    'Index là cấu trúc hỗ trợ tra cứu, ví dụ tìm một mã trong triệu dòng. Ghi thêm dòng phải cập nhật chỉ mục. Khi đọc gần hết bảng, quét tuần tự có thể rẻ hơn.¦An index supports lookup, such as finding one ID among millions. Inserts maintain it. Reading most of a table may favor a sequential scan.',
  ],
  db9: [
    'Trừ tiền tài khoản A thành công nhưng cộng vào B thất bại. Xử lý thế nào?¦The debit succeeds but the credit fails. What should happen?',
    'Đặt hai bước trong một giao dịch và ROLLBACK khi lỗi để cả hai cùng bị hủy. Chỉ COMMIT khi cả hai thành công.¦Use one transaction and ROLLBACK on failure to undo both. COMMIT only after both succeed.',
  ],
  dsa1: [
    'Time complexity của vòng lặp tăng i từ 1 bằng cách nhân đôi đến khi i ≥ n?¦Time complexity of doubling i from 1 until i ≥ n?',
    'O(log n). Sau k bước, i = 2ᵏ. Với n = 16 cần 4 bước. Độ phức tạp thời gian mô tả tốc độ tăng số thao tác.¦O(log n). After k steps i = 2ᵏ. For n = 16 it takes 4 steps. Time complexity describes growth of operation count.',
  ],
  dsa2: [
    'Chèn vào đầu mảng đặc có n phần tử còn đủ chỗ tốn bao nhiêu lần dịch?¦How many shifts to insert at the start of a packed n-element array with spare capacity?',
    'Dịch n phần tử từ cuối về đầu để tránh ghi đè, nên mất O(n). Truy cập theo chỉ số vẫn là O(1).¦Move n items starting at the end to avoid overwriting. Insertion is O(n), indexed access stays O(1).',
  ],
  dsa3: [
    'Trong khoảng đóng [4,5] với a[4] nhỏ hơn đích, cập nhật gì?¦With closed bounds [4,5] and a[4] below target, what changes?',
    'mid = 4, nên left = 5. Giữ left = 4 làm vòng lặp đứng yên.¦mid = 4, so left = 5. Keeping left = 4 prevents progress.',
  ],
  dsa4: [
    'Chèn X sau A trong A → B bằng hai thao tác nào?¦Insert X after A in A → B with which two operations?',
    'X.next = A.next rồi A.next = X. Nếu đổi thứ tự mà chưa lưu B, có thể tạo vòng X → X.¦Set X.next = A.next then A.next = X. Reversing without saving B can create an X → X loop.',
  ],
  dsa5: [
    'Thêm A rồi B. Stack và queue lấy phần tử nào trước?¦Insert A then B. What do a stack and queue remove first?',
    'Stack lấy B theo LIFO. Queue lấy A theo FIFO. Undo thường dùng stack, hàng đợi in thường dùng queue.¦Stack takes B by LIFO. Queue takes A by FIFO. Undo often uses a stack and printing a queue.',
  ],
  dsa6: [
    'Hai khóa có chung giá trị băm có bắt buộc bằng nhau?¦Do equal hashes imply equal keys?',
    'Không. Với h(k) = k mod 10, 7 và 17 cùng vào ô 7. Cần so sánh khóa để phân biệt.¦No. With h(k) = k mod 10, both 7 and 17 land in bucket 7. Compare keys to tell them apart.',
  ],
  dsa7: [
    'Cây tìm kiếm có gốc 5, trái 2, phải 9. Duyệt trung thứ tự cho gì?¦A search tree has root 5, left 2, right 9. What is its in-order sequence?',
    '2, 5, 9. Đi trái, thăm gốc, đi phải. Tính chất cây tìm kiếm bảo đảm thứ tự tăng với khóa phân biệt.¦2, 5, 9. Left, root, right. The search-tree invariant gives increasing order for distinct keys.',
  ],
  dsa8: [
    'Sắp xếp ổn định theo điểm với An 8, Bình 7, Chi 8 cho thứ tự nào?¦Stable sort by ascending grade for An 8, Bình 7, Chi 8?',
    'Bình, An, Chi. Hai người cùng 8 giữ thứ tự cũ. Khi trộn hai nửa đã sắp, ưu tiên phía trái nếu bằng nhau.¦Bình, An, Chi. Ties keep original order. When merging sorted halves, take from the left on a tie.',
  ],
  dsa9: [
    'Tìm đường đi ít chặng nhất trên đồ thị không trọng số bằng gì?¦How do you minimize hops in an unweighted graph?',
    'BFS dùng queue để thăm theo lớp khoảng cách. Đánh dấu khi đưa vào hàng đợi. DFS có thể đi sâu theo một đường dài trước.¦BFS uses a queue to visit distance layers. Mark when enqueuing. DFS may take a longer path first.',
  ],
  java1: [
    'Java trả gì cho 5 / 2 và 5 / 2.0?¦What are 5 / 2 and 5 / 2.0 in Java?',
    '2 và 2.5. Hai toán hạng int gây chia nguyên. Có double thì phép chia dùng số thực.¦2 and 2.5. Two int operands use integer division. A double operand triggers floating point division.',
  ],
  java2: [
    'for (int i = 0; i < 3; i++) chạy thân vòng lặp bao lần nếu không thoát sớm?¦How many iterations does for (int i = 0; i < 3; i++) execute without an early exit?',
    'Ba lần, i bằng 0, 1, 2. Dùng <= 3 sẽ thêm lần thứ tư.¦Three, with i equal to 0, 1, 2. Using <= 3 adds a fourth.',
  ],
  java3: [
    'Vì sao phương thức int abs(int n) chỉ có if (n < 0) return -n; không biên dịch?¦Why does int abs(int n) with only if (n < 0) return -n; fail to compile?',
    'Thiếu return cho n ≥ 0. Thêm return n; sau if. Khi xử lý miền int đầy đủ cần chú ý tràn với Integer.MIN_VALUE.¦Missing return for n ≥ 0. Add return n; after the if. Watch overflow at Integer.MIN_VALUE for the full int domain.',
  ],
  java4: [
    'new String("An") và "An" có cùng nội dung. So sánh thế nào?¦How should new String("An") and "An" be compared for content?',
    'Dùng equals. Toán tử == so sánh tham chiếu, hai đối tượng riêng có thể chứa cùng ký tự.¦Use equals. The == operator compares references and distinct objects can hold the same characters.',
  ],
  java5: [
    'List.of("A") có đọc được get(1) không?¦Can List.of("A") be read with get(1)?',
    'Không. size() = 1 nên chỉ có chỉ số 0. Muốn đọc chỉ số i cần 0 ≤ i < size().¦No. size() = 1 so only index 0 exists. Require 0 ≤ i < size().',
  ],
  java6: [
    'Vì sao chọn Map<String, Integer> thay vì Map<String, int>?¦Why use Map<String, Integer> instead of Map<String, int>?',
    'Trong Java 21, tham số kiểu cần kiểu tham chiếu. Integer là lớp bao cho int.¦Java 21 type arguments require reference types. Integer wraps int.',
  ],
  java7: [
    'Có nên bắt Exception rồi bỏ qua để xử lý danh sách rỗng?¦Should you silently catch Exception to handle an empty list?',
    'Kiểm tra isEmpty trước khi đọc. Bắt quá rộng có thể che lỗi khác và mất thông tin chẩn đoán.¦Check isEmpty before access. A broad catch can hide unrelated failures and diagnostics.',
  ],
  java8: [
    'Khi thấy IndexOutOfBoundsException, cần ghi lại dữ kiện gì để tái hiện?¦What should you record to reproduce IndexOutOfBoundsException?',
    'Ghi kích thước, chỉ số, đầu vào nhỏ nhất và dòng mã ứng dụng trong stack trace. Thử lại với n = 0, 1 và i = n.¦Record size, index, minimal input and the application line in the stack trace. Retest n = 0, 1 and i = n.',
  ],
  oop1: [
    'Hai lệnh new Student("An") có tạo cùng một đối tượng không?¦Do two new Student("An") expressions produce the same object?',
    'Mỗi new tạo một thể hiện riêng của lớp Student. Cùng tên chưa nói lên cùng danh tính.¦Each new creates a separate instance of Student. Sharing a name does not imply identity.',
  ],
  oop2: [
    'Một trường private có setter cho phép số âm. Bất biến số dư không âm đã an toàn chưa?¦A private field has a setter accepting negatives. Is the nonnegative balance invariant safe?',
    'Chưa. Kiểm tra ở cả hàm dựng và mọi thao tác thay đổi số dư, kể cả rút tiền.¦No. Check the constructor and every balance change, including withdrawals.',
  ],
  oop3: [
    'Thanh toán chỉ cần biết phí giao hàng. Nên công bố hành vi nào?¦Checkout needs a delivery quote. What behavior should be exposed?',
    'Công bố fee(km) cùng đơn vị và giới hạn đầu vào. Từng dịch vụ tự giữ công thức chi tiết.¦Expose fee(km) with units and input bounds. Each service keeps its detailed formula private.',
  ],
  oop4: [
    'Vì sao Checkout extends ShippingService là lựa chọn đáng nghi?¦Why might Checkout extends ShippingService be inappropriate?',
    'Checkout sử dụng dịch vụ phí và khó thay thế được chính dịch vụ ấy. Nhận dịch vụ qua hàm dựng phù hợp hơn.¦Checkout uses the service and is unlikely to substitute for it. Inject the service through the constructor.',
  ],
  oop5: [
    'Shipping s = new Express(). Nếu Express ghi đè fee, phương thức nào được gọi qua s?¦Shipping s = new Express(). Which override of fee is called through s?',
    'Express.fee vì phương thức đối tượng ghi đè được chọn theo đối tượng lúc chạy.¦Express.fee because overridden instance methods dispatch on the runtime object.',
  ],
  oop6: [
    'Muốn đổi công thức phí mà giữ nguyên Checkout, cần chuẩn bị gì?¦How do you change fees while keeping Checkout intact?',
    'Cho Checkout nhận Shipping. Triển khai chính sách mới với cùng hợp đồng, thay đối tượng ở nơi khởi tạo.¦Have Checkout accept Shipping. Implement the new policy under the same contract and swap objects at creation.',
  ],
  oop7: [
    'Một lớp vừa tính phí, vừa lưu đơn, vừa in hóa đơn. Nên tách theo tiêu chí nào?¦One class calculates fees, saves orders and prints receipts. How should responsibilities split?',
    'Tách theo lý do thay đổi. Chính sách phí, kho đơn hàng và trình in có thể thay đổi độc lập.¦Split by reason to change. Pricing, order storage and receipt rendering can evolve independently.',
  ],
  stat1: [
    'Gieo xúc xắc đều, xác suất vừa chẵn vừa lớn hơn 3 là bao nhiêu?¦Roll a fair die. Probability of an even outcome above 3?',
    'Giao hai biến cố là {4,6} trong 6 mặt đồng khả năng, nên P = 2/6 = 1/3.¦The intersection is {4,6} among six equiprobable faces, so P = 2/6 = 1/3.',
  ],
  stat2: [
    'Trong 12 bạn đi xe buýt có 3 bạn muộn. Tỷ lệ muộn có điều kiện là gì?¦Of 12 bus riders, 3 are late. Conditional late rate?',
    '3/12 = 25%. Điều kiện đi xe buýt xác định mẫu số.¦3/12 = 25%. The bus condition defines the denominator.',
  ],
  stat3: [
    'P(A)=0.2, P(B|A)=0.8, P(B)=0.4. P(A|B) bằng gì?¦Given P(A)=0.2, P(B|A)=0.8, P(B)=0.4, find P(A|B).',
    'Bayes cho P(A|B) = 0.8 × 0.2 / 0.4 = 0.4. Tử số chính là xác suất giao.¦Bayes gives P(A|B) = 0.8 × 0.2 / 0.4 = 0.4. The numerator is the joint probability.',
  ],
  stat4: [
    'Nhận 10 điểm với xác suất 0.3, còn lại 0. Kỳ vọng bằng gì?¦Earn 10 points with probability 0.3, otherwise 0. Expected points?',
    'E[X] = 10 × 0.3 + 0 × 0.7 = 3. Đây là trung bình dài hạn dù một lần chơi không thể được 3.¦E[X] = 10 × 0.3 + 0 × 0.7 = 3. This long-run mean need not be a possible single outcome.',
  ],
  stat5: [
    'Phân phối chuẩn có μ = 70 và σ = 5. Điểm 80 cách trung bình mấy độ lệch chuẩn?¦Normal distribution with μ = 70 and σ = 5. How many standard deviations above the mean is 80?',
    'z = (80 − 70)/5 = 2. Chuẩn hóa bằng cách trừ trung bình rồi chia độ lệch chuẩn dương.¦z = (80 − 70)/5 = 2. Center and divide by positive standard deviation.',
  ],
  stat6: [
    'Chỉ hỏi sinh viên ở thư viện để ước lượng giờ tự học toàn trường có rủi ro gì?¦What is risky about estimating campus study time only from library visitors?',
    'Thiên lệch chọn mẫu. Sinh viên ít tới thư viện có thể có thói quen khác. Tăng số người tại cùng địa điểm vẫn có thể giữ thiên lệch.¦Selection bias. Non-visitors may have different habits. More respondents at that site may preserve bias.',
  ],
  stat7: [
    'Mẫu 4, 6, 8 cho ước lượng điểm nào của trung bình tổng thể?¦Which point estimate of the population mean comes from 4, 6, 8?',
    'Dùng x̄ = (4 + 6 + 8)/3 = 6. Một ước lượng điểm chưa thể hiện độ bất định.¦Use x̄ = (4 + 6 + 8)/3 = 6. A point estimate alone does not express uncertainty.',
  ],
  stat8: [
    'Nếu 500 lần lập khoảng 95% có 469 khoảng chứa μ, quy trình có chắc sai?¦If 469 out of 500 nominal 95% intervals cover μ, is the method necessarily wrong?',
    'Không. 469/500 = 93.8%. Tần suất hữu hạn dao động ngẫu nhiên quanh mức bao phủ của quy trình.¦No. 469/500 = 93.8%. Finite frequencies fluctuate around the method’s coverage.',
  ],
  stat9: [
    'Đặt α = 0.05 trước kiểm định và quan sát p = 0.03. Kết luận gì?¦Choose α = 0.05 in advance and observe p = 0.03. Decision?',
    'Bác bỏ H₀ theo quy tắc p ≤ α nếu các giả định đúng. p đo xác suất thấy thống kê ít nhất cực đoan như vậy dưới H₀, không phải xác suất H₀ đúng.¦Reject H₀ under the test assumptions since p ≤ α. The p-value is a tail probability under H₀, not the probability H₀ is true.',
  ],
}
export const cards = topics.map((topic) => {
  const [front, back] = prompts[topic.id]
  const lesson = lessons[topic.lesson]
  return {
    ...topic,
    front,
    back,
    term: lesson?.term || topic.title,
    definition: lesson?.meaning || topic.goal,
  }
})
export const intervals = [1, 3, 7, 14, 30]
export function schedule(previous, remembered, now = new Date()) {
  const stage = remembered ? Math.min((previous?.stage ?? -1) + 1, intervals.length - 1) : -1
  const next = new Date(now)
  if (remembered) {
    next.setDate(next.getDate() + intervals[stage])
    next.setHours(0, 0, 0, 0)
  } else next.setMinutes(next.getMinutes() + 10)
  return { stage, due: next.getTime() }
}
export function dueCards(review, now = Date.now()) {
  return cards.filter((c) => review[c.id]?.due <= now).sort((a, b) => review[a.id].due - review[b.id].due)
}
