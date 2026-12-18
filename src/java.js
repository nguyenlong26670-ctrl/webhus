export const programs = {
  list:{
    task:'Sửa first để trả về tên đầu tiên, hoặc "-" khi danh sách rỗng.¦Fix first to return the first name, or "-" for an empty list.',
    start:'static String first(List<String> names) {\n  return names.get(0);\n}',
    hint:'Kiểm tra isEmpty() trước get(0).¦Check isEmpty() before get(0).',
    solution:'static String first(List<String> names) {\n  if (names.isEmpty()) return "-";\n  return names.get(0);\n}',
    cases:[['first(List.of())','-'],['first(List.of("An"))','An'],['first(List.of("Chi","Bình"))','Chi']]
  },
  binary:{
    task:'Trả chỉ số của x trong mảng tăng dần hoặc −1 khi thiếu. Dùng vòng lặp và hai biên đóng.¦Return the index of x in an ascending array or −1 if absent. Use a loop and two inclusive bounds.',
    start:'static int search(int[] a, int x) {\n  int left = 0, right = a.length - 1;\n  return -1;\n}',
    hint:'Lặp khi left <= right. Loại mid khi giá trị khác x.¦Loop while left <= right. Exclude mid on a mismatch.',
    solution:'static int search(int[] a, int x) {\n  int left = 0, right = a.length - 1;\n  while (left <= right) {\n    int mid = left + (right - left) / 2;\n    if (a[mid] == x) return mid;\n    if (a[mid] < x) left = mid + 1;\n    else right = mid - 1;\n  }\n  return -1;\n}',
    cases:[['search(new int[]{}, 4)','-1'],['search(new int[]{5}, 5)','0'],['search(new int[]{2,4,7}, 6)','-1'],['search(new int[]{1,3,5,7,8}, 8)','4'],['search(new int[]{-9,0}, -9)','0']]
  },
  map:{
    task:'Trả số lần xuất hiện của key trong danh sách, kể cả khi khóa vắng. Hãy dùng HashMap.¦Return the frequency of key in the list, including absent keys. Use a HashMap.',
    start:'static int count(List<String> ids, String key) {\n  Map<String,Integer> m = new HashMap<>();\n  return m.get(key);\n}',
    hint:'Đặt giá trị mặc định cho cả lúc cập nhật và lúc trả về.¦Supply a default when updating and returning.',
    solution:'static int count(List<String> ids, String key) {\n  Map<String,Integer> m = new HashMap<>();\n  for (String k : ids) m.put(k, m.getOrDefault(k,0)+1);\n  return m.getOrDefault(key,0);\n}',
    cases:[['count(List.of(), "A")','0'],['count(List.of("A","B","A"), "A")','2'],['count(List.of("B"), "A")','0'],['count(List.of("B"), "B")','1']]
  },
  encap:{
    task:'Hoàn thành lớp Grade. Giữ value là private final và ném IllegalArgumentException cho số nguyên ngoài 0…10.¦Complete Grade. Keep value private final and throw IllegalArgumentException for integers outside 0…10.',
    start:'static class Grade {\n  private final int value;\n  Grade(int v) { value = v; }\n  int get() { return value; }\n}',
    hint:'Kiểm tra v trước khi gán vào value.¦Check v before assigning value.',
    solution:'static class Grade {\n  private final int value;\n  Grade(int v) {\n    if (v < 0 || v > 10) throw new IllegalArgumentException();\n    value = v;\n  }\n  int get() { return value; }\n}',
    cases:[['new Grade(-1).get()','IllegalArgumentException'],['new Grade(0).get()','0'],['new Grade(10).get()','10'],['new Grade(11).get()','IllegalArgumentException'],['new Grade(7).get()','7']]
  },
  ship:{
    task:'Bổ sung Express tính phí 20 + 3 × km (nghìn đồng). Dùng cùng hợp đồng với Standard.¦Add Express at 20 + 3 × km (thousand VND). Use the same contract as Standard.',
    given:'interface Shipping { int fee(int km); }\nrecord Checkout(Shipping policy) {\n  int quote(int km) { return policy.fee(km); }\n}\nstatic class Standard implements Shipping {\n  public int fee(int km) { return 10 + 2 * km; }\n}',
    start:'static class Express implements Shipping {\n  public int fee(int km) { return 0; }\n}',
    hint:'Giữ chữ ký public int fee(int km). Chỉ thay công thức bên trong.¦Keep public int fee(int km). Change only the formula inside.',
    solution:'static class Express implements Shipping {\n  public int fee(int km) { return 20 + 3 * km; }\n}',
    cases:[['new Checkout(new Standard()).quote(4)','18'],['new Checkout(new Express()).quote(0)','20'],['new Checkout(new Express()).quote(4)','32'],['new Checkout(new Express()).quote(100)','320']]
  },
  stack:{
    task:'Kiểm tra chuỗi chỉ gồm ( ) [ ]. Chuỗi rỗng hợp lệ.¦Validate strings containing only ( ) [ ]. Empty input is valid.',
    start:'static boolean valid(String s) {\n  Deque<Character> st = new ArrayDeque<>();\n  return st.isEmpty();\n}',
    hint:'Với dấu đóng, kiểm tra ngăn xếp rỗng trước rồi so với dấu mở trên đỉnh.¦For a closer check emptiness first, then match the top opener.',
    solution:`static boolean valid(String s) {
  Deque<Character> st = new ArrayDeque<>();
  for (char c : s.toCharArray()) {
    if (c == '(' || c == '[') st.push(c);
    else if (st.isEmpty() || st.pop() != (c == ')' ? '(' : '[')) return false;
  }
  return st.isEmpty();
}`,
    cases:[['valid("")','true'],['valid("([])")','true'],['valid("([)]")','false'],['valid(")")','false'],['valid("[")','false']]
  }
}
