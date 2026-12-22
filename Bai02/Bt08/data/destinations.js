
const destinations = [
  {
    id: '1',
    name: 'Fairy Land',
    vietnameseName: 'Thế giới cổ tích',
    category: 'Phiêu lưu',
    description:
      'Fairy Land là phân khu mang đến không gian cổ tích đầy màu sắc với những công trình kiến trúc ấn tượng, quảng trường rộng lớn và nhiều hoạt động giải trí hấp dẫn. Du khách có thể khám phá Tata World River Adventure, trải nghiệm đường trượt Alpine Coaster, thử thách bản thân với Zipline và hòa mình vào không khí sôi động của những chương trình biểu diễn đặc sắc. Đây cũng là nơi diễn ra Tata Show – một trong những chương trình biểu diễn nổi bật của VinWonders Nha Trang. Fairy Land phù hợp với những ai yêu thích khám phá, giải trí và muốn lưu giữ những khoảnh khắc đáng nhớ trong chuyến đi.',
    highlights: [
      'Thế giới cổ tích và quảng trường thần thoại',
      'Tata Show đặc sắc',
      'Đường trượt Alpine Coaster',
      'Trải nghiệm Zipline',
      'Tata World River Adventure',
    ],
    image: require('../assets/fairy_land.jpg'),
  },

  {
    id: '2',
    name: 'Festive Hill',
    vietnameseName: 'Đồi lễ hội',
    category: 'Giải trí',
    description:
      'Festive Hill là điểm đến dành cho những du khách yêu thích cảm giác mạnh và các thử thách đầy phấn khích. Phân khu tập trung nhiều trò chơi vận động và giải trí có độ thử thách khác nhau, mang đến cảm giác hồi hộp trong từng trải nghiệm. Du khách có thể thử sức với Chuyến phiêu lưu hầm mỏ, Vũ khúc trên mây, Đua xe trên không và Con lắc vô cực. Mỗi trò chơi đều mang đến một cách trải nghiệm riêng, từ cảm giác tốc độ đến những chuyển động mạnh mẽ trên không trung. Đây là khu vực phù hợp cho nhóm bạn trẻ và những người muốn làm mới hành trình vui chơi bằng những thử thách thú vị.',
    highlights: [
      'Chuyến phiêu lưu hầm mỏ',
      'Vũ khúc trên mây',
      'Đua xe trên không',
      'Con lắc vô cực',
      'Các trò chơi cảm giác mạnh',
    ],
    image: require('../assets/festive_hill.jpg'),
  },

  {
    id: '3',
    name: "King's Garden",
    vietnameseName: 'Vườn thú',
    category: 'Thiên nhiên',
    description:
      "King's Garden là không gian khám phá thế giới động vật giữa khung cảnh xanh mát trên đảo Hòn Tre. Nơi đây quy tụ nhiều loài động vật đến từ các khu vực khác nhau trên thế giới, trong đó có hổ Bengal trắng, hà mã châu Phi, hồng hạc Mỹ và nhiều loài chim đặc sắc. Du khách có thể tham quan các khu vực sinh sống của động vật, tìm hiểu thêm về tập tính của từng loài và thưởng thức những chương trình biểu diễn chim thú vị. Không gian gần gũi với thiên nhiên cùng hoạt động tham quan đa dạng khiến King's Garden trở thành điểm dừng chân phù hợp cho gia đình, trẻ em và những người yêu thích thế giới động vật.",
    highlights: [
      'Khám phá hổ Bengal trắng',
      'Hồ hồng hạc Mỹ',
      'Hà mã châu Phi',
      'Thế giới chim và biểu diễn chim',
      'Không gian tham quan thiên nhiên',
    ],
    image: require('../assets/kings_garden.jpg'),
  },

  {
    id: '4',
    name: 'World Garden',
    vietnameseName: 'Đồi vạn hoa',
    category: 'Thiên nhiên',
    description:
      'World Garden là khu vườn thực vật độc đáo, nơi hội tụ nhiều bộ sưu tập cây xanh, hoa và các loài thực vật đặc sắc đến từ nhiều vùng trên thế giới. Du khách có thể khám phá Vườn Nhật với những nét kiến trúc mang phong cách truyền thống, chiêm ngưỡng bộ sưu tập xương rồng ấn tượng và tham quan các khu vườn được thiết kế theo chủ đề riêng. Bên cạnh vẻ đẹp của hệ thực vật, Bánh xe bầu trời Sky Wheel còn mang đến cơ hội ngắm nhìn toàn cảnh đảo Hòn Tre và vùng biển Nha Trang từ trên cao. Đây là địa điểm lý tưởng dành cho những ai yêu thiên nhiên, thích chụp ảnh và muốn tìm kiếm một không gian thư giãn giữa hành trình khám phá.',
    highlights: [
      'Vườn Nhật mang phong cách truyền thống',
      'Bộ sưu tập xương rồng',
      'Các khu vườn thực vật theo chủ đề',
      'Bánh xe bầu trời Sky Wheel',
      'Không gian check-in giữa thiên nhiên',
    ],
    image: require('../assets/world_garden.jpg'),
  },

  {
    id: '5',
    name: 'Sea World',
    vietnameseName: 'Thế giới đại dương',
    category: 'Khám phá',
    description:
      'Sea World đưa du khách bước vào hành trình khám phá thế giới đại dương với hệ sinh thái sinh vật biển đa dạng và không gian thủy cung ấn tượng. Điểm nhấn của phân khu là Cung điện Hải Vương với hệ thống bể trưng bày và đường hầm mái vòm, giúp du khách quan sát các loài sinh vật biển ở nhiều góc nhìn khác nhau. Bên cạnh hoạt động tham quan, du khách còn có thể thưởng thức chương trình biểu diễn nàng tiên cá và tìm hiểu thêm về đời sống dưới đại dương. Đây là trải nghiệm phù hợp cho cả người lớn lẫn trẻ em, đặc biệt dành cho những ai yêu thích khám phá thế giới tự nhiên và các sinh vật biển.',
    highlights: [
      'Cung điện Hải Vương',
      'Đường hầm mái vòm dưới nước',
      'Khám phá sinh vật biển',
      'Chương trình biểu diễn nàng tiên cá',
      'Trải nghiệm tìm hiểu hệ sinh thái đại dương',
    ],
    image: require('../assets/sea_world.jpg'),
  },

  {
    id: '6',
    name: 'Tropical Paradise',
    vietnameseName: 'Thiên đường nhiệt đới',
    category: 'Thư giãn',
    description:
      'Tropical Paradise là phân khu công viên nước mang đến không khí vui chơi sôi động giữa khung cảnh biển đảo nhiệt đới. Nơi đây sở hữu nhiều đường trượt nước với các cấp độ thử thách khác nhau, hồ tạo sóng, khu vui chơi dành cho trẻ em và khu vực vịnh phao nổi rộng lớn. Du khách có thể lựa chọn những đường trượt đầy tốc độ dành cho người yêu thích cảm giác mạnh hoặc tận hưởng những hoạt động dưới nước nhẹ nhàng cùng bạn bè và gia đình. Với sự kết hợp giữa vui chơi dưới nước và không gian nghỉ ngơi, Tropical Paradise là điểm dừng chân lý tưởng để giải nhiệt và tận hưởng một ngày tràn đầy năng lượng tại VinWonders Nha Trang.',
    highlights: [
      'Hệ thống đường trượt nước',
      'Vịnh phao nổi',
      'Hồ tạo sóng',
      'Khu vui chơi nước dành cho trẻ em',
      'Các trò chơi tương tác dưới nước',
    ],
    image: require('../assets/tropical_paradise.jpg'),
  },
];

export default destinations;
