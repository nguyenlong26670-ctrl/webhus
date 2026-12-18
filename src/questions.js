// Format per language: prompt, correct choice, two distractors, reasoning.
const sets = {
  join:[
    ['Khách có 2 đơn góp mấy dòng vào INNER JOIN theo mã khách?~2~1~0~Mỗi đơn khớp tạo một cặp. Khóa khách duy nhất vẫn có thể khớp nhiều đơn. 0 chỉ xảy ra khi không có cặp nào.',
     'How many rows does a buyer with two orders add to an INNER JOIN on customer ID?~2~1~0~Each matching order creates a pair. A unique customer can match multiple orders. Zero requires no matches.'],
    ['Khách chưa mua xuất hiện thế nào trong customers LEFT JOIN orders?~Một dòng với mã đơn NULL~Bị loại~Mã đơn là 0~LEFT giữ hàng trái. INNER mới loại hàng không khớp. NULL biểu thị thiếu dữ liệu, 0 là một giá trị.',
     'How does a non-buyer appear in customers LEFT JOIN orders?~One row with a NULL order ID~Omitted~Order ID 0~LEFT preserves left rows. INNER omits unmatched rows. NULL means missing, while 0 is a value.'],
    ['Cần giữ mọi khách nhưng chỉ đính kèm đơn đã trả tiền. Đặt điều kiện trạng thái ở đâu?~ON của LEFT JOIN~WHERE o.paid = 1~ON của INNER JOIN~ON giới hạn cặp khớp trước khi bổ sung NULL. WHERE loại NULL và INNER bỏ khách chưa trả tiền.',
     'Keep every customer but attach only paid orders. Where does the payment filter belong?~LEFT JOIN ON~WHERE o.paid = 1~INNER JOIN ON~ON restricts matches before NULL extension. WHERE drops NULL and INNER loses buyers without paid orders.'],
    ['Bốn khách có lần lượt 0, 0, 1, 3 đơn. LEFT JOIN tạo mấy dòng?~6~4~3~Cộng 1 + 1 + 1 + 3. Bốn là số đơn thực, ba chỉ tính khách cuối.',
     'Four customers have 0, 0, 1, 3 orders. How many LEFT JOIN rows?~6~4~3~Sum 1 + 1 + 1 + 3. Four counts real orders only, three counts the last customer only.']
  ],
  group:[
    ['Nhóm có id đơn 7, NULL, 9. COUNT(id) bằng bao nhiêu?~2~3~16~Hai giá trị có mặt. COUNT(*) cho 3 và SUM(id) cho 16.',
     'A group has order IDs 7, NULL, 9. What is COUNT(id)?~2~3~16~Two values are present. COUNT(*) gives 3 and SUM(id) gives 16.'],
    ['Hai khách cùng tên cần hai dòng báo cáo. Nhóm theo gì?~Mã khách duy nhất~Tên khách~Mã đơn~Tên sẽ gộp hai người. Mã đơn sẽ tách một khách theo từng đơn. Mã khách giữ đúng đơn vị báo cáo.',
     'Two namesakes need distinct report rows. Group by what?~Unique customer ID~Name~Order ID~Names merge the buyers. Order IDs split a buyer into orders. Customer ID keeps the required granularity.'],
    ['Lọc nhóm có ít nhất 3 đơn thật sau LEFT JOIN bằng gì?~HAVING COUNT(o.id) >= 3~WHERE COUNT(o.id) >= 3~HAVING COUNT(o.id) > 3~HAVING chạy sau nhóm. WHERE chưa có kết quả tổng hợp. Dấu > loại nhầm nhóm có đúng 3 đơn.',
     'Keep groups with at least 3 real orders after LEFT JOIN. Which clause?~HAVING COUNT(o.id) >= 3~WHERE COUNT(o.id) >= 3~HAVING COUNT(o.id) > 3~HAVING runs after grouping. WHERE cannot use that count. Strict > loses exactly three.'],
    ['Mỗi đơn lưu cả tên khách dù tên chỉ phụ thuộc mã khách. Sửa thiết kế thế nào?~Lưu tên ở customers, đơn giữ khóa ngoại~Đặt tên khách làm khóa chính~Thêm DISTINCT khi đọc~Tách phụ thuộc bắc cầu để sửa tên một lần. Tên có thể trùng. DISTINCT chỉ tác động kết quả đọc.',
     'Each order stores a name determined only by customer ID. How should the design change?~Keep names in customers and a foreign key in orders~Use name as primary key~Read with DISTINCT~Remove the transitive dependency for one-place updates. Names may repeat. DISTINCT only affects query results.']
  ],
  binary:[
    ['Điều gì bảo đảm bỏ được nửa trái khi a[mid] nhỏ hơn đích?~Mảng tăng không giảm~Mảng có độ dài chẵn~Mọi số đều dương~Thứ tự cho biết mọi giá trị bên trái ≤ a[mid]. Tính chẵn và dấu không ràng buộc thứ tự.',
     'What permits discarding the left half when a[mid] is below target?~Nondecreasing order~Even length~Positive numbers~Ordering makes every left value ≤ a[mid]. Parity and sign impose no ordering.'],
    ['Với [2,5,8,9,14], tìm 9. Cặp biên sau lần so sánh đầu?~[3,4]~[2,4]~[0,1]~mid = 2 và 8 < 9. Bỏ cả mid nên left = 3. Giữ 2 thừa một vị trí, còn đi trái loại đích.',
     'Find 9 in [2,5,8,9,14]. Bounds after one comparison?~[3,4]~[2,4]~[0,1]~mid = 2 and 8 < 9. Exclude mid so left = 3. Keeping 2 repeats work, going left loses the target.'],
    ['Mảng 15 phần tử cần tối đa bao nhiêu lần xét mid?~4~3~15~Kích thước tối đa lần lượt 15, 7, 3, 1. Ba bước còn một phần tử. 15 là quét tuyến tính.',
     'At most how many mid checks for 15 elements?~4~3~15~Maximum sizes are 15, 7, 3, 1. Three steps leave one candidate. Fifteen is a linear scan.'],
    ['Chỉ tìm một lần trên mảng chưa sắp xếp. Cách nào đơn giản và đúng với O(n)?~Duyệt tuần tự~Tìm nhị phân ngay~Sắp xếp bằng merge sort rồi tìm~Quét một lượt không cần thứ tự. Tìm nhị phân có thể sai và merge sort tốn O(n log n).',
     'One lookup on an unsorted array. Which approach is simple and correct in O(n)?~Linear scan~Immediate binary search~Merge sort then search~A scan needs no order. Binary search can fail and merge sort costs O(n log n).']
  ],
  stack:[
    ['push(2), push(5), pop() trả về gì?~5~2~Rỗng~LIFO lấy 5 vừa thêm. FIFO mới lấy 2. Còn 2 trong ngăn xếp.',
     'What does push(2), push(5), pop() return?~5~2~Empty~LIFO removes the latest 5. FIFO would take 2. The stack still holds 2.'],
    ['Dấu nào gây lỗi đầu tiên trong ([)]?~)~]~[~Đọc từ trái, [ nằm trên đỉnh khi gặp ). Dấu mở hợp lệ và chưa cần xét dấu ] cuối.',
     'Which symbol first fails in ([)]?~)~]~[~Scanning left to right, [ is on top when ) arrives. Opening is valid and the last ] is never needed.'],
    ['Trình soạn thảo cần hoàn tác thao tác mới nhất. Chọn cấu trúc nào?~Stack~Queue FIFO~Tập hợp không thứ tự~Stack giữ thứ tự ngược thời gian. Queue lấy thao tác cũ nhất, tập hợp mất thứ tự.',
     'An editor needs to undo its latest change. What should it use?~Stack~FIFO queue~Unordered set~A stack reverses time order. A queue takes the oldest edit and a set loses order.'],
    ['Chuỗi gồm n dấu mở liên tiếp. Bộ nhớ phụ cho ngăn xếp?~O(n)~O(1)~O(log n)~Mỗi dấu chờ một vị trí, chưa có pop. Không có bước chia đôi hoặc giới hạn cố định.',
     'For n consecutive openers, how much stack space is needed?~O(n)~O(1)~O(log n)~Each opener needs a slot with no pops yet. There is no halving or constant bound.']
  ],
  list:[
    ['List.of().get(0) cho kết quả gì?~IndexOutOfBoundsException~null~NoSuchElementException~Chỉ số 0 không nhỏ hơn size() = 0. get không có giá trị mặc định. getFirst() mới ném NoSuchElementException.',
     'What does List.of().get(0) produce?~IndexOutOfBoundsException~null~NoSuchElementException~Index 0 is not below size() = 0. get has no default. getFirst() would throw NoSuchElementException.'],
    ['Danh sách có 3 tên. Chỉ số cuối hợp lệ?~2~3~1~Chỉ số 0, 1, 2. Số 3 là kích thước, 1 là vị trí giữa.',
     'A list contains three names. Last valid index?~2~3~1~Indices are 0, 1, 2. Three is the size, one is the middle.'],
    ['names khác null. Điều kiện nào bảo đảm có thể đọc tên thứ hai?~names.size() >= 2~!names.isEmpty()~names.size() > 2~get(1) cần 1 < size(). Khác rỗng có thể chỉ có một, còn > 2 loại nhầm danh sách hai tên.',
     'For non-null names, which check accepts exactly the lists with a second name?~names.size() >= 2~!names.isEmpty()~names.size() > 2~get(1) needs 1 < size(). Nonempty may mean one. > 2 wrongly excludes two.'],
    ['Muốn kiểm tra điều kiện bảo vệ get(0) ở đúng hai phía ranh giới, chọn cỡ nào?~0 và 1~1 và 2~0 và 0~0 kích hoạt dự phòng, 1 vừa đủ truy cập. Hai ca cùng phía bỏ sót một nhánh.',
     'Which sizes test both sides of the get(0) guard boundary?~0 and 1~1 and 2~0 and 0~Zero takes the fallback, one just permits access. Same-side cases miss a branch.']
  ],
  map:[
    ['Sau put("A",1) rồi put("A",2) trên Map rỗng, size() bằng gì?~1~2~3~Khóa A chỉ xuất hiện một lần. 2 là giá trị mới, 3 là tổng hai giá trị chưa từng được lưu cùng lúc.',
     'After put("A",1) then put("A",2) on an empty map, what is size()?~1~2~3~Key A occurs once. Two is its new value, three sums values never stored together.'],
    ['Với khóa mới, getOrDefault(k,0) + 1 cho gì?~1~0~null~Khóa vắng trả 0 rồi cộng 1. get(k) mới có thể cho null. 0 chỉ là bước trung gian.',
     'For a missing key, what is getOrDefault(k,0) + 1?~1~0~null~Missing gives zero, then add one. Plain get(k) could give null. Zero is intermediate.'],
    ['Dãy A,B,A,C,A. Cặp (size, count[A]) là gì?~(3,3)~(5,3)~(3,2)~Ba khóa khác nhau trong năm lượt. A xuất hiện ở lượt 1, 3, 5.',
     'For A,B,A,C,A, what is (size, count[A])?~(3,3)~(5,3)~(3,2)~Three distinct keys in five scans. A occurs at 1, 3 and 5.'],
    ['Xử lý 1 triệu lượt của 20 mã bằng bảng tần suất. Có bao nhiêu cặp khóa–giá trị?~20~1 triệu~1~Mỗi mã có bộ đếm riêng. Lượt lặp chỉ cập nhật giá trị. Một bộ đếm chung sẽ mất thông tin từng mã.',
     'A frequency table processes a million scans for 20 IDs. How many entries?~20~One million~1~Each ID has its own counter. Repeats only update it. One counter loses per-ID information.']
  ],
  encap:[
    ['Tại sao private vẫn chưa đủ bảo vệ điểm?~Setter có thể gán sai~private cho phép mọi lớp sửa~private tự kiểm tra biên~private giới hạn nơi truy cập. Chính lớp vẫn phải kiểm tra mỗi đường thay đổi.',
     'Why is private alone insufficient to protect scores?~A setter may assign invalid data~Every class can write private fields~private checks the range automatically~private limits access. The class must still check every mutation path.'],
    ['Điều kiện nào từ chối đúng các điểm ngoài 0…10?~v < 0 || v > 10~v < 0 && v > 10~v <= 0 || v >= 10~Vi phạm một biên là đủ. Hai vi phạm không thể đồng thời. Dấu bằng loại cả điểm hợp lệ ở biên.',
     'Which guard rejects exactly the scores outside 0…10?~v < 0 || v > 10~v < 0 && v > 10~v <= 0 || v >= 10~Either violation suffices. Both cannot hold. Inclusive guards reject valid endpoints.'],
    ['Lớp giữ final List<String> mutable. Trả thẳng List nội bộ có rủi ro gì?~Bên ngoài sửa nội dung~Không thể gọi get~final tự tạo bản sao~final chỉ chặn gán lại tham chiếu. Đọc và sửa nội dung vẫn được nếu danh sách cho phép. Cân nhắc List.copyOf.',
     'What risk comes from returning an internal mutable final List<String>?~External mutation~Cannot call get~final makes a copy~final prevents reassignment only. Contents remain accessible and mutable. Consider List.copyOf.'],
    ['Điểm 7 cần đổi thành 9 trong mô hình bất biến. Nên làm gì?~Tạo Grade(9) qua kiểm tra~Gán trực tiếp trường final~Bỏ kiểm tra khi sửa~Tạo mới duy trì bất biến. Gán lại final bị cấm. Bỏ kiểm tra cho phép giá trị sai.',
     'Change 7 to 9 in an immutable grade model. How?~Construct a checked Grade(9)~Assign directly to the final field~Skip validation on edits~Construction preserves the invariant. Reassigning final is forbidden. Skipping checks permits invalid data.']
  ],
  ship:[
    ['Checkout giữ tham chiếu Shipping. Đây là quan hệ nào?~Có và sử dụng một dịch vụ~Là một dịch vụ phí~Luôn kế thừa Express~Checkout ủy quyền cho đối tượng thành phần. Nó không cần triển khai Shipping hoặc kế thừa một chính sách cụ thể.',
     'Checkout holds a Shipping reference. What is the relationship?~Has and uses a service~Is a pricing service~Always extends Express~Checkout delegates to a component. It need not implement Shipping or extend a specific policy.'],
    ['Shipping s = new Express(). fee(4) chạy theo đâu?~Express~Tên biến s~Kiểu tĩnh quyết định toàn bộ~Đối tượng thực là Express. Kiểu tĩnh xác định lời gọi hợp lệ, tên biến không điều khiển hành vi.',
     'Shipping s = new Express(). What determines fee(4) behavior?~Express~The name s~Static type alone~The object is Express. The static type checks call validity and the variable name has no effect.'],
    ['Thêm chính sách lấy tại cửa hàng miễn phí. Sửa tối thiểu ở đâu?~Thêm Pickup và chọn ở nơi tạo đơn~Sửa mọi quote~Đổi chữ ký fee theo từng lớp~Giữ hợp đồng fee(km), trả 0 cho Pickup. Phía gọi dùng cùng phương thức. Đổi chữ ký sẽ phá hợp đồng.',
     'Add free in-store pickup. What changes are sufficient?~Add Pickup and select it at creation~Rewrite every quote~Change each fee signature~Keep fee(km) and return 0 for Pickup. Callers use the same method. Changing signatures breaks the contract.'],
    ['Express tính 20 + 3 × km, thường 10 + 2 × km. Chênh lệch ở 5 km?~15~35~20~Express là 35, thường là 20. Lấy 35 − 20 để tìm phần chênh lệch.',
     'Express costs 20 + 3 × km, standard 10 + 2 × km. Difference at 5 km?~15~35~20~Express is 35, standard is 20. Subtract 35 − 20 for the difference.']
  ],
  cond:[
    ['Mẫu số trong P(A | B) là gì?~P(B)~P(A)~P(A ∩ B)~Giữ nhóm B làm không gian mẫu. P(A) dùng khi đảo điều kiện, giao nằm trên tử.',
     'What is the denominator in P(A | B)?~P(B)~P(A)~P(A ∩ B)~Use B as the sample space. P(A) reverses the condition and the intersection is the numerator.'],
    ['Khi P(B) = 0, công thức tỷ số cho P(A | B) thế nào?~Không xác định~Bằng 0~Bằng 1~Không thể chia cho 0. Cả 0 và 1 đều là xác suất xác định nên không thể suy ra từ tỷ số này.',
     'When P(B) = 0, what does the ratio formula give for P(A | B)?~Undefined~0~1~Division by zero is undefined. Neither 0 nor 1 is implied.'],
    ['Trong 80 sinh viên, 20 đi xe buýt và 5 trong số đó đi muộn. Tỷ lệ muộn trong nhóm đi xe buýt?~25%~6.25%~75%~Chọn 20 người làm mẫu số. 5/20 = 25%. 5/80 là tỷ lệ đồng thời. 75% là đi đúng giờ trong nhóm.',
     'Of 80 students, 20 take a bus and 5 of those are late. Late rate among bus users?~25%~6.25%~75%~Use 20 as denominator. 5/20 = 25%. 5/80 is joint. 75% are on time among riders.'],
    ['40% sinh viên học tối. Trong nhóm đó 30% học Java. Bao nhiêu phần trăm toàn lớp vừa học tối vừa học Java?~12%~30%~70%~Nhân 0.4 × 0.3. 30% dùng mẫu số là nhóm học tối. Cộng hai tỷ lệ khác mẫu số không cho giao.',
     '40% study at night. Of those 30% study Java. What share of the class does both?~12%~30%~70%~Multiply 0.4 × 0.3. The 30% only describes night learners. Adding these proportions does not give an intersection.']
  ],
  ci:[
    ['95% trong khoảng tin cậy cho thời gian đi học trung bình nói về điều gì?~Tỷ lệ khoảng chứa μ qua nhiều lần lấy mẫu~Tỷ lệ từng sinh viên trong khoảng~Xác suất 95% μ cố định thuộc khoảng đã thấy~Quy trình tạo khoảng biến đổi qua các mẫu. μ cố định. Dữ liệu cá nhân có độ phân tán khác với trung bình.',
     'What does 95% in a mean commute confidence interval describe?~Share of intervals covering μ over many samples~Share of individual commutes inside~95% probability the fixed μ is in this observed interval~Intervals vary across samples. μ is fixed. Individual observations have different variability from means.'],
    ['Giữ σ cố định, tăng n từ 25 lên 100. Độ rộng khoảng 95% thay đổi ra sao?~Còn một nửa~Còn một phần tư~Gấp đôi~Độ rộng tỉ lệ nghịch √n. Căn tăng từ 5 lên 10, không tăng bốn lần. Mẫu lớn làm khoảng hẹp hơn.',
     'With fixed σ increase n from 25 to 100. What happens to 95% interval width?~Halves~Quarters~Doubles~Width scales inversely with √n. The root rises from 5 to 10, not fourfold. Larger samples narrow intervals.'],
    ['Mẫu chuẩn độc lập n = 100, x̄ = 30 phút và σ = 10 đã biết. Khoảng 95% cho trung bình?~[28.04, 31.96]~[10.4, 49.6]~[29, 31]~SE = 10/10 = 1. Nhân 1.96 rồi cộng trừ. Dùng σ trực tiếp làm khoảng quá rộng. Dùng 1 SE thiếu hệ số.',
     'Independent normal sample n = 100, mean 30 minutes, known σ = 10. 95% mean interval?~[28.04, 31.96]~[10.4, 49.6]~[29, 31]~SE = 10/10 = 1. Add and subtract 1.96 SE. Using σ is too wide and one SE misses the multiplier.'],
    ['Khảo sát 16 thời gian đi học độc lập từ tổng thể chuẩn, chưa biết σ. Chọn cách nào?~Khoảng t với 15 bậc tự do~Khoảng z biết σ~Khoảng cho tỷ lệ~Ước lượng σ bằng s nên dùng t với n − 1. Dữ liệu là thời gian, mục tiêu là trung bình liên tục. Thiếu σ để dùng z chính xác.',
     'Survey 16 independent normal commute times with unknown σ. Which method?~t interval with 15 degrees of freedom~Known-σ z interval~Proportion interval~Estimate σ with s and use t with n − 1. Times are continuous, not binary. Exact known-σ z needs σ.']
  ]
}

export const questions = Object.entries(sets).flatMap(([lesson,rows],index)=>rows.map(([vi,en],i)=>{
  const eng=en.split('~')
  const [prompt,correct,a,b,reason]=vi.split('~').map((s,j)=>s+'¦'+eng[j])
  const answer=(i+index*2+1)%3
  const choices=[a,b]
  choices.splice(answer,0,correct)
  return {key:lesson+i,lesson,prompt,choices,answer,reason,kind:i<2?'concept':'apply',difficulty:i===0?'easy':i===3?'hard':'medium'}
}))
export const question = id=>questions.find(q=>q.key===id)
export const kinds={concept:'Khái niệm¦Concept',apply:'Vận dụng¦Application',lab:'Thực hành¦Lab'}
export const levels={easy:'Cơ bản¦Basic',medium:'Trung bình¦Intermediate',hard:'Nâng cao¦Advanced'}
