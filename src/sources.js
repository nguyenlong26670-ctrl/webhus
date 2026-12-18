export const sources = {
  "join": [
    {
      "name": "PostgreSQL 17 · 2.6 Joins Between Tables",
      "guide": "So sánh các dòng khớp với dòng được giữ bên trái.¦Compare matched rows and rows preserved on the left.",
      "url": "https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/query.sgml#L442-L595"
    },
    {
      "name": "SQLite · join.test",
      "guide": "Đọc test LEFT JOIN và thử đổi điều kiện ON.¦Read the LEFT JOIN tests and vary ON.",
      "url": "https://github.com/sqlite/sqlite/blob/master/test/join.test#L249-L320"
    }
  ],
  "group": [
    {
      "name": "PostgreSQL 17 · GROUP BY & HAVING",
      "guide": "Theo dõi thứ tự nhóm rồi lọc.¦Trace grouping followed by filtering.",
      "url": "https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/queries.sgml"
    },
    {
      "name": "PostgreSQL 17 · COUNT",
      "guide": "So sánh hai dạng COUNT khi có NULL.¦Compare the two COUNT forms with NULL.",
      "url": "https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/func.sgml#L21835-L21862"
    }
  ],
  "binary": [
    {
      "name": "OpenDSA · Binary Search",
      "guide": "Xem vì sao được phép bỏ một nửa mảng.¦Review the elimination argument.",
      "url": "https://github.com/OpenDSA/OpenDSA/blob/master/RST/en/Searching/BinarySearch.rst"
    },
    {
      "name": "Princeton · Algorithms, BinarySearch.java",
      "guide": "Đối chiếu cách cập nhật hai biên.¦Check the two boundary updates.",
      "url": "https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/BinarySearch.java#L52-L68"
    }
  ],
  "stack": [
    {
      "name": "Princeton · Algorithms, Stack.java",
      "guide": "Theo dõi thay đổi đỉnh khi push và pop.¦Trace top changes on push and pop.",
      "url": "https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/Stack.java"
    },
    {
      "name": "OpenJDK 21 · Deque",
      "guide": "Đọc bảng so sánh API queue và stack.¦Compare queue and stack operations.",
      "url": "https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/Deque.java"
    }
  ],
  "list": [
    {
      "name": "OpenJDK 21 · List.get",
      "guide": "Đọc điều kiện của chỉ số trong get.¦Read the index precondition in get.",
      "url": "https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/List.java#L561-L575"
    },
    {
      "name": "OpenJDK 21 · ArrayList",
      "guide": "Đối chiếu ngoại lệ của get và getFirst.¦Compare get and getFirst exceptions.",
      "url": "https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/ArrayList.java#L419-L444"
    }
  ],
  "map": [
    {
      "name": "OpenJDK 21 · Map",
      "guide": "Đọc hợp đồng getOrDefault khi khóa vắng.¦Check getOrDefault for missing keys.",
      "url": "https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/Map.java#L670-L696"
    },
    {
      "name": "OpenJDK 21 · HashMap",
      "guide": "Xem giả định về phân tán của hàm băm.¦Review hash dispersion assumptions.",
      "url": "https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/HashMap.java#L39-L72"
    }
  ],
  "encap": [
    {
      "name": "OpenJDK 21 · LocalDate",
      "guide": "Tìm hàm create kiểm tra ngày hợp lệ.¦Inspect date validation in create.",
      "url": "https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/time/LocalDate.java"
    },
    {
      "name": "OpenJDK 21 · BigDecimal",
      "guide": "Tra các trường private final và cách tạo giá trị mới.¦Look for private final fields and new value creation.",
      "url": "https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/math/BigDecimal.java"
    }
  ],
  "ship": [
    {
      "name": "Java Design Patterns · Strategy",
      "guide": "Theo dõi cách truyền chiến lược vào đối tượng.¦Trace strategy injection into a client.",
      "url": "https://github.com/iluwatar/java-design-patterns/blob/master/strategy/README.md"
    },
    {
      "name": "OpenJDK 21 · Comparator",
      "guide": "Xem một hợp đồng có nhiều cách triển khai.¦See how multiple implementations share a contract.",
      "url": "https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/Comparator.java#L36-L145"
    }
  ],
  "cond": [
    {
      "name": "OpenStax · Introductory Statistics 2e §3.1",
      "guide": "Tìm định nghĩa conditional probability.¦Find the conditional probability definition.",
      "url": "https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m46942/index.cnxml"
    },
    {
      "name": "OpenStax · Introductory Statistics 2e §3.3",
      "guide": "Làm bài Try It về quy tắc nhân.¦Try the multiplication rule exercise.",
      "url": "https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m46947/index.cnxml"
    }
  ],
  "ci": [
    {
      "name": "OpenStax · Introductory Statistics 2e §8.1",
      "guide": "Đọc cách chọn z và diễn giải mức tin cậy.¦Read about z and confidence interpretation.",
      "url": "https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m47002/index.cnxml"
    },
    {
      "name": "OpenStax · Introductory Statistics 2e §7.1",
      "guide": "Xem cách sai số chuẩn phụ thuộc vào n.¦Check how standard error depends on n.",
      "url": "https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/main/modules/m46994/index.cnxml"
    }
  ]
}
