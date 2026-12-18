# Đối chiếu học liệu

Ngày kiểm tra theo đồng hồ máy Cloud là 18/12/2026. Danh mục dùng trực tiếp trong từng bài nằm ở [src/sources.js](../src/sources.js). Mỗi mục ghi tên đơn vị, tài liệu, đường dẫn tới phần đã đọc và mục đích. Các bản nguồn tiếng Anh bên dưới đều truy cập được qua raw.githubusercontent.com (HTTP 200). Bài giảng, tình huống, mã bài tập và dữ liệu nhỏ được tự biên soạn. Chỉ dẫn liên kết tới học liệu ngoài. Quyền tái phân phối từng tài liệu chưa được rà soát.

## Tài liệu trường

Kết nối đến [somethink.top](https://somethink.top/) bị proxy Cloud từ chối với HTTP 403. Cả năm môn đang dùng lộ trình tham khảo. Cần đề cương đúng kỳ, thứ tự chương, chuẩn đầu ra, lab, đề minh họa, cơ cấu điểm và ngưỡng A+ để đối chiếu trước khi gắn nhãn **Trên lớp**. Các đề trong ứng dụng là đề mô phỏng. Số chương là thứ tự nội bộ. Các mục chưa có bài chi tiết trong [bản đồ](../src/catalog.js) đang chờ học liệu và biên soạn.

## Nội dung đã đọc

Các trang HTML chính của PostgreSQL, dev.java, Oracle API, Princeton, Penn State, OpenStax và MIT OCW cũng gặp giới hạn mạng. Các liên kết sau dẫn tới bản nguồn giáo trình, tài liệu API và mã minh họa công khai đã đọc. Mục Java dùng OpenJDK 21. Phòng SQL dùng SQLite và chỉ đối chiếu cú pháp chung với PostgreSQL 17. Khoảng tin cậy áp dụng cho trung bình chuẩn, biết σ.

### Database · JOIN

- So sánh các dòng khớp với dòng được giữ bên trái. [PostgreSQL 17 · 2.6 Joins Between Tables](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/query.sgml#L442-L595)
- Đọc test LEFT JOIN và thử đổi điều kiện ON. [SQLite · join.test](https://github.com/sqlite/sqlite/blob/master/test/join.test#L249-L320)

### Database · GROUP BY

- Theo dõi thứ tự nhóm rồi lọc. [PostgreSQL 17 · GROUP BY & HAVING](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/queries.sgml)
- So sánh hai dạng COUNT khi có NULL. [PostgreSQL 17 · COUNT](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/func.sgml#L21835-L21862)

### DSA · Binary search

- Xem vì sao được phép bỏ một nửa mảng. [OpenDSA · Binary Search](https://github.com/OpenDSA/OpenDSA/blob/master/RST/en/Searching/BinarySearch.rst)
- Đối chiếu cách cập nhật hai biên. [Princeton · Algorithms, BinarySearch.java](https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/BinarySearch.java#L52-L68)

### DSA · Stack

- Theo dõi thay đổi đỉnh khi push và pop. [Princeton · Algorithms, Stack.java](https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/Stack.java)
- Đọc bảng so sánh API queue và stack. [OpenJDK 21 · Deque](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/Deque.java)

### Java · List

- Đọc điều kiện của chỉ số trong get. [OpenJDK 21 · List.get](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/List.java#L561-L575)
- Đối chiếu ngoại lệ của get và getFirst. [OpenJDK 21 · ArrayList](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/ArrayList.java#L419-L444)

### Java · Map

- Đọc hợp đồng getOrDefault khi khóa vắng. [OpenJDK 21 · Map](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/Map.java#L670-L696)
- Xem giả định về phân tán của hàm băm. [OpenJDK 21 · HashMap](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/HashMap.java#L39-L72)

### OOP · Encapsulation

- Tìm hàm create kiểm tra ngày hợp lệ. [OpenJDK 21 · LocalDate](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/time/LocalDate.java)
- Tra các trường private final và cách tạo giá trị mới. [OpenJDK 21 · BigDecimal](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/math/BigDecimal.java)

### OOP · Strategy

- Theo dõi cách truyền chiến lược vào đối tượng. [Java Design Patterns · Strategy](https://github.com/iluwatar/java-design-patterns/blob/master/strategy/README.md)
- Xem một hợp đồng có nhiều cách triển khai. [OpenJDK 21 · Comparator](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/Comparator.java#L36-L145)

### Xác suất có điều kiện

- Tìm định nghĩa conditional probability. [OpenStax · Introductory Statistics 2e §3.1](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m46942/index.cnxml)
- Làm bài Try It về quy tắc nhân. [OpenStax · Introductory Statistics 2e §3.3](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m46947/index.cnxml)

### Khoảng tin cậy

- Đọc cách chọn z và diễn giải mức tin cậy. [OpenStax · Introductory Statistics 2e §8.1](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m47002/index.cnxml)
- Xem cách sai số chuẩn phụ thuộc vào n. [OpenStax · Introductory Statistics 2e §7.1](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m46994/index.cnxml)

Các mục bổ sung đã đọc gồm ràng buộc khóa chính, khóa ngoại trong [PostgreSQL DDL](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/ddl.sgml#L941) và quy ước vị trí chèn trong [OpenJDK Arrays](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/Arrays.java#L1651).

## Đọc bổ sung cho thẻ tự ôn

Các thẻ là câu hỏi ngắn tự biên soạn theo lộ trình tham khảo. Đã đối chiếu thêm các mục sau trong bản nguồn tiếng Anh cùng ngày. Các chủ đề chỉ có thẻ vẫn chờ biên soạn bài đầy đủ và xác minh với trường.

- [PostgreSQL 17 · Index và chi phí ghi](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/indices.sgml)
- [PostgreSQL 17 · Giao dịch và tính nguyên tử](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/advanced.sgml)
- [OpenJDK 21 · LinkedList và liên kết nút](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/LinkedList.java)
- [OpenJDK 21 · String.equals và length](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/lang/String.java)
- [OpenJDK 21 · Throwable và stack trace](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/lang/Throwable.java)
- [Princeton · BFS và số cạnh](https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/BreadthFirstPaths.java)
- [Princeton · Duyệt sâu DFS](https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/DepthFirstPaths.java)
- [Princeton · BST và thứ tự khóa](https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/BST.java)
- [Princeton · Tính ổn định của Merge sort](https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/Merge.java)
- [OpenStax Statistics 2e · Kỳ vọng](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m46959/index.cnxml)
- [OpenStax Statistics 2e · Chuẩn hóa z](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m46980/index.cnxml)
- [OpenStax Statistics 2e · p-value](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m47044/index.cnxml)
- [OpenStax Statistics 2e · Quyết định kiểm định](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m47019/index.cnxml)
- [OpenStax Statistics 2e · Bảng chéo](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m46935/index.cnxml)
