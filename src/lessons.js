import { topics } from './catalog.js'

// Each worked example includes a decision, a calculation and a way to check it.
export const lessons = {
  join: {
    title: 'Kết nối bảng với SQL JOIN¦Combining tables with SQL JOIN', minutes: 15,
    term: 'JOIN', meaning: 'Phép nối tạo một dòng cho mỗi cặp bản ghi thỏa điều kiện ON.¦A join produces one row per pair of records satisfying ON.',
    hook: 'Ba khách hàng, ba đơn hàng. Vì sao báo cáo lại có bốn dòng?¦Three customers, three orders. Why does the report have four rows?',
    intuition: 'Bạn cần tên khách ở customers và mã đơn ở orders. Một khách có thể đặt nhiều đơn, nên hãy tưởng tượng lần lượt ghép từng khách với từng phiếu mua của họ. Khóa chính customers.id nhận diện khách. Khóa ngoại orders.customer_id chỉ người đặt.¦You need names from customers and order IDs from orders. Match each customer to every receipt they own. The primary key customers.id identifies a customer. The foreign key orders.customer_id points to the buyer.',
    rule: 'INNER JOIN chỉ lấy cặp khớp. LEFT JOIN giữ thêm một dòng với các cột phải là NULL (thiếu dữ liệu) cho mỗi khách chưa đặt hàng. Với k đơn khớp, một khách góp k hoặc max(1, k) dòng tương ứng.¦INNER JOIN keeps matches only. LEFT JOIN adds a row with NULL (missing) right columns per customer without orders. For k matches a customer contributes k or max(1, k) rows respectively.',
    example: 'customers.id  1      2    3\norders.id     11,12  13   —',
    steps: ['An (1) khớp 11 và 12. Bình (2) khớp 13. Tổng INNER là 2 + 1 + 0 = 3.¦An (1) matches 11 and 12. Bình (2) matches 13. INNER totals 2 + 1 + 0 = 3.',
      'Chi (3) chưa mua. Để báo cáo đủ khách, đặt customers bên trái. LEFT cho 2 + 1 + 1 = 4 dòng.¦Chi (3) has no orders. Put customers on the left to report all customers. LEFT gives 2 + 1 + 1 = 4 rows.',
      'Đối chiếu từng id. Tên An lặp lại vì mã đơn khác nhau. DISTINCT trên tên sẽ làm mất chi tiết đơn.¦Verify each ID. An repeats because the order IDs differ. DISTINCT on names would hide order details.'],
    trap: 'WHERE o.id > 11 loại cả dòng NULL. Để giữ mọi khách, đặt điều kiện phụ trong ON.¦WHERE o.id > 11 also drops NULL rows. Keep all customers by moving the extra condition into ON.',
    related: 'group'
  },
  group: {
    title: 'Đếm đơn hàng với GROUP BY¦Counting orders with GROUP BY', minutes: 12,
    term: 'GROUP BY', meaning: 'Gom các dòng cùng giá trị khóa nhóm để tính một kết quả cho mỗi nhóm.¦Group rows sharing key values to compute one result per group.',
    hook: 'Vì sao khách chưa mua gì vẫn được tính một đơn?¦Why does a customer with no purchases get one order?',
    intuition: 'Báo cáo cần một dòng mỗi khách. Sau LEFT JOIN, khách chưa mua vẫn có dòng đại diện với mã đơn NULL. Hãy đếm chính mã đơn.¦A report needs one row per customer. After LEFT JOIN a non-buyer has a placeholder row with a NULL order ID. Count the IDs themselves.',
    rule: 'WHERE lọc dòng trước khi nhóm. GROUP BY xác định nhóm. COUNT(*) đếm dòng, COUNT(x) bỏ NULL. HAVING lọc sau khi tính tổng hợp.¦WHERE filters rows before grouping. GROUP BY defines groups. COUNT(*) counts rows, COUNT(x) ignores NULL. HAVING filters after aggregation.',
    example: 'customer_id   1   1   2   3\norder_id     11  12  13  NULL',
    steps: ['Nhóm theo mã khách duy nhất, tránh gộp người trùng tên.¦Group by unique customer ID so namesakes stay distinct.',
      'Đếm o.id theo nhóm để được 2, 1, 0. COUNT(*) lại cho 2, 1, 1.¦Count o.id per group for 2, 1, 0. COUNT(*) would give 2, 1, 1.',
      'Kiểm tra tổng bằng 3 đơn. Thêm HAVING COUNT(o.id) >= 2 nếu chỉ cần khách mua lại.¦Check that counts sum to three orders. Add HAVING COUNT(o.id) >= 2 for repeat customers.'],
    trap: 'Tách tên khách sang customers để đổi tên ở một nơi. Nếu lưu tên trong mọi đơn, một lần cập nhật sót có thể chia một khách thành hai nhóm.¦Keep names in customers for one-place updates. Duplicating names on orders risks inconsistent groups after a partial edit.',
    related:'join'
  },
  binary: {
    title:'Tìm kiếm nhị phân¦Binary search', minutes:18, term:'Binary search',
    meaning:'Tìm kiếm nhị phân loại nửa miền đã sắp xếp sau mỗi lần so sánh không khớp.¦Binary search discards half a sorted range after each mismatch.',
    hook:'Làm sao tìm mã 16 trong hàng triệu mã đã sắp xếp chỉ với khoảng 20 lần so sánh?¦How can you find ID 16 among a million sorted IDs in about 20 comparisons?',
    intuition:'Nếu giá trị giữa nhỏ hơn đích, mọi phần tử bên trái cũng nhỏ hơn. Trên mảng chưa sắp xếp, suy luận đó có thể loại nhầm đáp án.¦If the middle value is too small, so is everything to its left. In an unsorted array that inference could discard the answer.',
    rule:'Giữ khoảng đóng [left, right] chứa mọi vị trí còn có thể đúng. Time complexity (độ phức tạp thời gian) đo tốc độ tăng số thao tác. Tối đa ⌊log₂ n⌋ + 1 bước với n ≥ 1, tức O(log n). Bản lặp dùng O(1) bộ nhớ phụ.¦Keep a closed interval [left, right] of possible positions. Time complexity measures operation growth. At most ⌊log₂ n⌋ + 1 steps for n ≥ 1, hence O(log n). The iterative version uses O(1) extra space.',
    example:'[2, 4, 7, 9, 13, 16, 21]    target = 16\nmid = left + (right - left) / 2',
    steps:['Bắt đầu 0…6. Chia nguyên cho mid = 3, giá trị 9 < 16.¦Start at 0…6. Integer division gives mid = 3, value 9 < 16.',
      'Đặt left = 4. Khoảng 4…6 cho mid = 5. a[5] = 16 nên trả về 5.¦Set left = 4. Range 4…6 gives mid = 5. a[5] = 16 so return 5.',
      'Nếu left > right, trả −1. Thử mảng rỗng và mảng một phần tử để kiểm tra biên.¦If left > right, return −1. Test empty and singleton arrays to check boundaries.'],
    trap:'Gán left = mid có thể lặp vô hạn khi chỉ còn hai phần tử. Thư viện Arrays.binarySearch mã hóa điểm chèn khi thất bại, còn bài này quy ước −1.¦Setting left = mid may loop forever with two elements. Arrays.binarySearch encodes the insertion point on failure. This exercise uses −1.',
    related:'stack'
  },
  stack: {
    title:'Ngăn xếp và dấu ngoặc¦Stacks and balanced brackets',minutes:14,term:'Stack',
    meaning:'Ngăn xếp lấy ra phần tử thêm gần nhất theo nguyên tắc LIFO.¦A stack removes the most recent addition first (LIFO).',
    hook:'Vì sao ([)] sai dù số ngoặc mở và đóng bằng nhau?¦Why is ([)] invalid despite equal opening and closing counts?',
    intuition:'Khi đóng một cặp, phải khép cặp mở gần nhất. Stack giữ những dấu đang chờ. Queue (hàng đợi) lấy phần tử cũ nhất theo FIFO nên phù hợp xếp hàng, không phù hợp kiểm tra lồng nhau.¦A closing bracket must match the latest pending opening. A stack holds pending openings. A queue takes the oldest item first (FIFO), useful for waiting lines, unsuitable for nesting.',
    rule:'Gặp mở thì push (đẩy vào). Gặp đóng thì kiểm tra đỉnh rồi pop (lấy ra). Kết thúc phải rỗng. Thời gian O(n), bộ nhớ phụ O(n) khi có n dấu mở liên tiếp.¦Push each opener. For a closer check the top and pop it. Finish with an empty stack. O(n) time and O(n) extra space for n consecutive openers.',
    example:'([])   →   (   →   ([   →   (   →   ∅',
    steps:['Đẩy ( rồi [. Đỉnh là [.¦Push ( then [. The top is [.',
      'Dấu ] khớp [ nên bỏ [. Dấu ) khớp ( nên bỏ (.¦The ] matches [ so remove [. The ) matches ( so remove (.',
      'Không còn dấu chờ. Với ([)] thì ) gặp [ ở đỉnh, phải dừng ngay.¦Nothing remains. With ([)] the ) encounters [ on top, so reject immediately.'],
    trap:'Kiểm tra rỗng trước pop để xử lý chuỗi bắt đầu bằng dấu đóng.¦Check emptiness before pop to handle a leading closing bracket.',related:'binary'
  },
  list: {
    title:'Xử lý danh sách rỗng¦Handling empty lists', minutes:15,term:'List<E>',
    meaning:'Danh sách có thứ tự, phần tử kiểu E và chỉ số bắt đầu từ 0.¦An ordered list of elements of type E with zero-based indices.',
    hook:'Trang điểm danh chưa có sinh viên. Chương trình sẽ in gì khi gọi get(0)?¦A register has no students yet. What will get(0) print?',
    intuition:'List<String> giữ các tên theo thứ tự. Danh sách rỗng vẫn là một đối tượng hợp lệ, nhưng chưa có vị trí đầu tiên để đọc.¦List<String> stores names in order. An empty list is a valid object with no first position to read.',
    rule:'get(i) yêu cầu 0 ≤ i < size(). Vi phạm gây IndexOutOfBoundsException. Dùng isEmpty() để rẽ nhánh trước khi đọc. Giả sử tham số và các tên đều khác null.¦get(i) requires 0 ≤ i < size(). A violation raises IndexOutOfBoundsException. Branch on isEmpty() before reading. Assume a non-null list and non-null names.',
    example:'List<String> names = List.of();\nSystem.out.println(names.get(0));',
    steps:['size() = 0 nên 0 < 0 sai. Lỗi xảy ra trước khi println in tên.¦size() = 0, so 0 < 0 is false. The error occurs before println prints a name.',
      'Quy ước hiển thị "-" khi chưa có tên. Trả về sớm ở nhánh rỗng.¦Use "-" when no names exist. Return early for an empty list.',
      'Với ["An", "Chi"], get(0) cho "An". Thử thêm một tên duy nhất để kiểm tra điều kiện.¦With ["An", "Chi"], get(0) yields "An". Test one name as a boundary.'],
    trap:'getFirst() của Java 21 vẫn ném NoSuchElementException khi rỗng. Kiểm tra tham chiếu null không cho biết số phần tử.¦Java 21 getFirst() still throws NoSuchElementException on an empty list. A null check cannot tell you the size.',related:'encap'
  },
  map: {
    title:'Đếm tần suất với HashMap¦Frequency counts with HashMap',minutes:14,term:'Map<K, V>',
    meaning:'Ánh xạ mỗi khóa kiểu K tới tối đa một giá trị kiểu V.¦A mapping from each key of type K to at most one value of type V.',
    hook:'Làm sao tổng hợp số lần mỗi mã sinh viên quét thẻ?¦How do you count badge scans per student ID?',
    intuition:'Một khóa là một mã. Mỗi lần gặp lại mã, tăng bộ đếm cũ. Generics (kiểu tham số) giúp trình biên dịch kiểm tra kiểu khóa và giá trị.¦Each key is an ID. Each repeat increments the old counter. Generics let the compiler check key and value types.',
    rule:'Dùng Map<String, Integer>. Khi khóa vắng, getOrDefault(k, 0) cho 0. put thay giá trị theo khóa. Với hàm băm phân tán tốt, n lượt cần O(n) thời gian kỳ vọng và O(k) chỗ cho k mã khác nhau.¦Use Map<String, Integer>. For an absent key getOrDefault(k, 0) gives 0. put replaces the value. With well-dispersed hashes, n scans take expected O(n) time and O(k) space for k distinct IDs.',
    example:'A, B, A  →  {A=2, B=1}\ncounts.put(id, counts.getOrDefault(id, 0) + 1);',
    steps:['A vắng nên ghi 0 + 1.¦A is absent, so store 0 + 1.','B có khóa riêng. A lần hai đọc 1 rồi ghi 2.¦B has its own key. The second A reads 1 and writes 2.','Tổng tần suất 2 + 1 bằng 3 lượt. size() chỉ cho 2 mã.¦The total 2 + 1 equals three scans. size() reports just two IDs.'],
    trap:'get(k) có thể trả null khi thiếu khóa. Cộng 1 vào null gây NullPointerException do tự động mở hộp.¦get(k) can return null for a missing key. Adding 1 to null raises NullPointerException during unboxing.',related:'ship'
  },
  encap: {
    title:'Đóng gói và bảo vệ trạng thái¦Encapsulation and state safety',minutes:12,term:'Encapsulation',
    meaning:'Đóng gói kiểm soát cách mã bên ngoài truy cập hoặc thay đổi trạng thái đối tượng.¦Encapsulation controls how external code accesses or changes object state.',
    hook:'Làm thế nào để điểm thi luôn nằm trong đoạn 0–10?¦How can an exam score always stay within 0–10?',
    intuition:'Nếu điểm công khai, bất kỳ nơi nào cũng có thể gán 12. Đưa quy tắc kiểm tra về lớp sở hữu điểm để mọi đường tạo đối tượng đều qua cùng một cổng.¦With a public score any caller can assign 12. Put validation in the owning class so all construction paths check the same rule.',
    rule:'Bất biến là điều kiện phải đúng cho mọi đối tượng hợp lệ. Dùng private để giới hạn truy cập, final cho trường chỉ gán một lần và kiểm tra đầu vào trước khi gán.¦An invariant must hold for every valid object. Use private for access, final for a field assigned once, and validate before assignment.',
    example:'class Grade {\n  private final int value;\n  Grade(int v) {\n    if (v < 0 || v > 10) throw new IllegalArgumentException();\n    value = v;\n  }\n}',
    steps:['Chọn điểm nguyên, kiểm tra cả hai đầu.¦Choose integer scores and check both ends.','Từ chối −1 và 11. Cho phép 0 và 10.¦Reject −1 and 11. Accept 0 and 10.','Khi cần sửa điểm, tạo Grade mới qua cùng hàm dựng.¦To change a grade, create a new Grade through the same constructor.'],
    trap:'private không bảo vệ dữ liệu nếu setter công khai bỏ qua kiểm tra. final trên một List chỉ cố định tham chiếu.¦A public unchecked setter defeats private state. A final List reference does not freeze the contents.',related:'list'
  },
  ship: {
    title:'Đa hình trong tính phí giao hàng¦Polymorphic delivery fees',minutes:20,term:'Polymorphism',
    meaning:'Đa hình cho phép cùng một lời gọi chọn cách xử lý theo đối tượng thực tế.¦Polymorphism lets one call dispatch to behavior on the actual object.',
    hook:'Thêm giao hỏa tốc có cần sửa mọi màn hình thanh toán?¦Does express delivery require editing every checkout screen?',
    intuition:'Interface (giao diện) mô tả hợp đồng fee(km). Checkout giữ một đối tượng báo giá qua composition (kết hợp đối tượng). Giao thường và hỏa tốc là hai cách thực hiện hợp đồng.¦An interface describes the fee(km) contract. Checkout holds a pricing object through composition. Standard and express are two implementations.',
    rule:'Dùng kế thừa khi đối tượng con thay thế được đối tượng cha. Ở đây Checkout sử dụng dịch vụ phí, nên nhận Shipping qua hàm dựng và ủy quyền lời gọi. Mỗi cách tính tuân theo cùng đơn vị, miền đầu vào và kiểu trả về.¦Use inheritance for substitutable subtypes. Checkout uses a pricing service, so inject Shipping through its constructor and delegate. Each policy shares units, input domain and return type.',
    example:'interface Shipping { int fee(int km); }\nrecord Checkout(Shipping policy) {\n  int quote(int km) { return policy.fee(km); }\n}',
    steps:['Quy ước quãng đường nguyên 0…100 km, phí tính bằng nghìn đồng. Giao thường 10 + 2 × km.¦Use integer distances of 0…100 km and fees in thousands of VND. Standard costs 10 + 2 × km.',
      'Thêm Express implements Shipping với 20 + 3 × km. Nơi tạo đơn chọn Express.¦Add Express implements Shipping at 20 + 3 × km. The order creator selects Express.',
      'Ở 4 km, cùng quote(4) cho 18 hoặc 32. Kiểm thử lại giao thường để phát hiện lỗi khi mở rộng.¦At 4 km the same quote(4) returns 18 or 32. Retest standard shipping to catch regressions.'],
    trap:'Nếu Checkout vẫn rẽ nhánh theo tên lớp, mỗi chính sách mới vẫn buộc sửa Checkout.¦If Checkout still branches on class names, every new policy still requires changing Checkout.',related:'map'
  },
  cond: {
    title:'Xác suất có điều kiện¦Conditional probability',minutes:12,term:'Conditional probability',
    meaning:'Xác suất có điều kiện đo khả năng xảy ra A trong nhóm đã biết B.¦Conditional probability measures the likelihood of A in the group where B holds.',
    hook:'60% người học nhóm đạt điểm giỏi. Có phải 60% người giỏi học nhóm?¦60% of group learners excel. Do 60% of top students study in groups?',
    intuition:'Giả sử chọn đều một sinh viên trong lớp. Khi biết người đó học nhóm, chỉ xét các sinh viên học nhóm. Đổi điều kiện sẽ đổi mẫu số.¦Choose one student uniformly. Given group study, consider only group learners. Reversing the condition changes the denominator.',
    rule:'P(A | B) = P(A ∩ B) / P(B), với P(B) > 0. Do đó P(A ∩ B) = P(A | B) × P(B).¦P(A | B) = P(A ∩ B) / P(B), for P(B) > 0. Therefore P(A ∩ B) = P(A | B) × P(B).',
    example:'N = 100     A = 40     B = 30     A ∩ B = 18',
    steps:['A là đạt giỏi, B là học nhóm. Có 18 bạn thuộc cả hai.¦A means excelling, B means group study. Eighteen students meet both.','Trong 30 bạn học nhóm, 18 đạt giỏi. P(A | B) = 18/30 = 60%.¦Of 30 group learners, 18 excel. P(A | B) = 18/30 = 60%.','Trong 40 bạn giỏi, 18 học nhóm. P(B | A) = 18/40 = 45%.¦Of 40 top students, 18 study in groups. P(B | A) = 18/40 = 45%.'],
    trap:'Mối liên hệ quan sát được chưa đủ để kết luận học nhóm gây ra điểm cao.¦An observed association alone cannot establish that group study causes high scores.',related:'ci'
  },
  ci: {
    title:'Khoảng tin cậy 95%¦95% confidence intervals',minutes:18,term:'Confidence interval',
    meaning:'Khoảng tin cậy là khoảng ước lượng tạo bởi phương pháp có mức bao phủ xác định khi lặp lại lấy mẫu.¦An interval estimate produced by a method with a specified long-run coverage rate.',
    hook:'Nếu lặp lại khảo sát thời gian đi học, vì sao mỗi lần lại có một khoảng khác nhau?¦Why does a repeated survey of commute time produce a different interval each time?',
    intuition:'Trung bình thật μ cố định. Mỗi mẫu ngẫu nhiên cho trung bình khác, nên khoảng bao quanh nó dịch chuyển. Qua nhiều lần, khoảng 95% các khoảng tạo theo quy trình sẽ chứa μ khi giả định đúng.¦The true mean μ is fixed. Each random sample has a different mean, so the interval shifts. Over many repetitions about 95% of intervals cover μ under the assumptions.',
    rule:'Với mẫu độc lập cùng phân phối chuẩn và σ đã biết, sai số chuẩn SE = σ/√n. Khoảng hai phía 95% là x̄ ± 1.96 × SE. Nếu phải ước lượng σ từ mẫu chuẩn, dùng phân phối t với n − 1 bậc tự do.¦For independent identically normal observations with known σ, standard error SE = σ/√n. A two-sided 95% interval is x̄ ± 1.96 × SE. When estimating σ from a normal sample, use t with n − 1 degrees of freedom.',
    example:'n = 25     x̄ = 32 min     σ = 10 min',
    steps:['SE = 10/√25 = 2 phút.¦SE = 10/√25 = 2 minutes.','Biên sai số là 1.96 × 2 = 3.92 phút.¦The margin is 1.96 × 2 = 3.92 minutes.','Ước lượng thời gian đi học trung bình với độ tin cậy 95% trong khoảng [28.08, 35.92] phút. Tăng n gấp bốn sẽ giảm một nửa độ rộng.¦We estimate the mean commute with 95% confidence as [28.08, 35.92] minutes. Quadrupling n halves the width.'],
    trap:'Mức 95% mô tả quy trình tạo khoảng. Nó không cho biết tỷ lệ sinh viên có thời gian đi lại trong khoảng.¦95% describes the procedure. It does not describe the share of individual commutes inside the interval.',related:'cond'
  }
}
export const lessonIds = Object.keys(lessons)
for (const id of lessonIds) {
  lessons[id].topic = topics.find(t => t.lesson === id)
  lessons[id].sub = lessons[id].topic.sub
}
export const lessonsFor = sub => lessonIds.filter(id => lessons[id].sub === sub)
