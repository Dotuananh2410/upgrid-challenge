export interface Lesson {
  id: string;
  lessonNum: number;
  title: string;
  subtitle: string;
  description: string;
  challengeDetail: string;
  imagePlaceholder: string;
}

export interface Stage {
  id: string;
  title: string;
  active: boolean;
  lessons: Lesson[];
}

export const STAGES_DATA: Stage[] = [
  {
    id: "stage_1",
    title: "CHẶNG 1: NỀN TẢNG LOGIC & NGHỆ THUẬT ĐẾM",
    active: true,
    lessons: [
      {
        id: "les_01",
        lessonNum: 1,
        title: "Biểu đồ Venn & Thế giới giao thoa",
        subtitle: "Buổi 1",
        description: "Khái niệm tập hợp, tập con. Sử dụng biểu đồ Venn để giải bài toán đếm nhiều điều kiện.",
        challengeDetail: "Đề bài: Tính số lượng số chia hết cho các số 2, 3, 5 trong khoảng từ 1 đến 1000.",
        imagePlaceholder: "⭕"
      },
      {
        id: "les_02",
        lessonNum: 2,
        title: "Tư duy Logic & Thuật toán cơ bản",
        subtitle: "Buổi 2",
        description: "Các bài toán dạng đúng - sai, phương pháp chia nhóm để tìm số bí mật.",
        challengeDetail: "Đề bài: Mở rộng thuật toán cơ bản trong khoa học máy tính: tìm số với k câu hỏi khi 2^(k-1) < n <= 2^k.",
        imagePlaceholder: "🧠"
      },
      {
        id: "les_03",
        lessonNum: 3,
        title: "Nguyên lý Dirichlet I: Chuồng & Thỏ",
        subtitle: "Buổi 3",
        description: "Nhận diện \"chuồng\" và \"thỏ\". Các bài toán về số dư, sự tồn tại.",
        challengeDetail: "Đề bài: Chứng minh luôn tìm được 2 số có tổng chia hết cho 2 từ ba số bất kỳ, hoặc 4 số có tổng chia hết cho 4 từ 7 số bất kỳ.",
        imagePlaceholder: "🐰"
      },
      {
        id: "les_04",
        lessonNum: 4,
        title: "Nguyên lý Dirichlet II: Ứng dụng",
        subtitle: "Buổi 4",
        description: "Ứng dụng Dirichlet vào các dạng toán hình học và thực tế.",
        challengeDetail: "Đề bài: Bài toán chia nhóm và chọn quả cân để cân các vật có khối lượng nguyên từ 1 đến 15 kg.",
        imagePlaceholder: "⚖️"
      }
    ]
  },
  {
    id: "stage_2",
    title: "CHẶNG 2: BÀI TOÁN KHÔNG GIAN & BÀI TOÁN CỜ",
    active: true,
    lessons: [
      {
        id: "les_05",
        lessonNum: 5,
        title: "Bí ẩn trên bàn cờ 8 × 8",
        subtitle: "Buổi 5",
        description: "Đếm số lượng hình chữ nhật trên bàn cờ 8 × 8 (1296 hình).",
        challengeDetail: "Đề bài: Bài toán quân mã đi liên tiếp vào mỗi ô một lần không lặp lại.",
        imagePlaceholder: "♟️"
      },
      {
        id: "les_06",
        lessonNum: 6,
        title: "Nghệ thuật phủ lát (Tiling)",
        subtitle: "Buổi 6",
        description: "Sử dụng quân domino kích thước 1x2 hoặc 1x3 để phủ kín các bàn cờ bị khuyết góc.",
        challengeDetail: "Đề bài: Các quân polimino 4 đơn vị và khả năng ghép chúng thành một hình chữ nhật.",
        imagePlaceholder: "🧱"
      },
      {
        id: "les_07",
        lessonNum: 7,
        title: "Hình học tổ hợp: Màu & Không gian",
        subtitle: "Buổi 7",
        description: "Bài toán sơn các điểm, đoạn thẳng trên mặt phẳng và sự cắt nhau.",
        challengeDetail: "Đề bài: n đường thẳng chia mặt phẳng nhiều nhất thành bao nhiêu miền?",
        imagePlaceholder: "🕸️"
      },
      {
        id: "les_08",
        lessonNum: 8,
        title: "Hình học tổ hợp: Cắt và chia",
        subtitle: "Buổi 8",
        description: "Bài toán về đường chéo đa giác lồi: tính số giao điểm khi không có 3 đường chéo đồng quy.",
        challengeDetail: "Đề bài: Bài toán cắt bánh ga tô bằng các nhát cắt thẳng để được nhiều phần nhất.",
        imagePlaceholder: "🍕"
      }
    ]
  },
  {
    id: "stage_3",
    title: "CHẶNG 3: TRÒ CHƠI TOÁN HỌC (GAME THEORY)",
    active: true,
    lessons: [
      {
        id: "les_09",
        lessonNum: 9,
        title: "Trò chơi bốc sỏi & Lấy số",
        subtitle: "Buổi 9",
        description: "Phân tích bài toán hai nắm sỏi trên bàn (8 viên và 12 viên) và luật lấy sỏi để tìm người chiến thắng.",
        challengeDetail: "Đề bài: Trò chơi chọn số từ 1 đến 101 để hiệu của hai số cuối cùng là 55.",
        imagePlaceholder: "💎"
      },
      {
        id: "les_10",
        lessonNum: 10,
        title: "Chiến thuật đối xứng & Tô màu",
        subtitle: "Buổi 10",
        description: "Trò chơi thay nhau nối đường chéo của đa giác lồi 12 đỉnh không cắt nhau.",
        challengeDetail: "Đề bài: Sử dụng tư duy đối xứng để thắng trận trong trò chơi nối đường chéo hoặc sơn cạnh lập phương bằng hai màu.",
        imagePlaceholder: "🎨"
      },
      {
        id: "les_11",
        lessonNum: 11,
        title: "Bàn cờ độc & Thuật toán đi lùi",
        subtitle: "Buổi 11",
        description: "Bài toán thanh sô-cô-la 8x8 bị nhiễm độc ở ô trên cùng bên trái.",
        challengeDetail: "Đề bài: Sử dụng phương pháp truy hồi (lội ngược dòng từ trạng thái kết thúc) để tìm nước đi ban đầu chiến thắng.",
        imagePlaceholder: "🍫"
      },
      {
        id: "les_12",
        lessonNum: 12,
        title: "Chuyên đề số học: Chọn & Loại",
        subtitle: "Buổi 12",
        description: "Các bài toán chọn số thỏa mãn điều kiện tích hoặc tổng không chia hết.",
        challengeDetail: "Đề bài: Bỏ 1 số trong các số 1, 2, ..., 10 để chia thành 2 nhóm có tích bằng nhau.",
        imagePlaceholder: "🔢"
      }
    ]
  },
  {
    id: "stage_4",
    title: "CHẶNG 4: LÝ THUYẾT ĐỒ THỊ & THỬ THÁCH TỔNG HỢP",
    active: true,
    lessons: [
      {
        id: "les_13",
        lessonNum: 13,
        title: "Nhập môn Đồ thị & Khoảng cách",
        subtitle: "Buổi 13",
        description: "Các điểm và đoạn thẳng nối nhau.",
        challengeDetail: "Đề bài: Bài toán đặt trạm cứu hỏa trên bản đồ 35 thành phố sao cho khoảng cách không quá 5km.",
        imagePlaceholder: "📍"
      },
      {
        id: "les_14",
        lessonNum: 14,
        title: "Đường đi ngắn nhất & Chi phí",
        subtitle: "Buổi 14",
        description: "Tìm hành trình nhỏ nhất đi qua 9 thành phố trên đảo Cyberland.",
        challengeDetail: "Đề bài: Bài toán tìm đường đi rẻ nhất từ đảo Cướp biển đến Kho báu hoặc từ làng Hencida đến Boncida.",
        imagePlaceholder: "🏝️"
      },
      {
        id: "les_15",
        lessonNum: 15,
        title: "Quy nạp toán học cơ bản",
        subtitle: "Buổi 15",
        description: "Khái niệm bước nhảy quy nạp và ứng dụng đếm.",
        challengeDetail: "Đề bài: Bài toán mắc rèm cửa chia khoảng cách đều nhau, hoặc bài toán 4 bà trao đổi thông tin qua điện thoại cần ít nhất bao nhiêu cuộc gọi.",
        imagePlaceholder: "📞"
      },
      {
        id: "les_16",
        lessonNum: 16,
        title: "Thử thách Kim cương (Tổng kết)",
        subtitle: "Buổi 16",
        description: "Cuộc thi cuối khóa giải quyết các bài toán hóc búa, kết hợp lễ trao chứng nhận.",
        challengeDetail: "Đề bài: Tìm số vòng cổ kim cương của công chúa Ngọc Anh hoặc cân 8 viên kim cương với số lần ít nhất.",
        imagePlaceholder: "💎"
      }
    ]
  }
];
