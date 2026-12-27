// Danh sách cảm xúc
export const moods = [
  {
    id: 'happy',
    label: 'Vui vẻ',
    emoji: '😊',
    color: '#F4AB89',
    background: '#FFE0C9',
  },
  {
    id: 'calm',
    label: 'Bình yên',
    emoji: '😌',
    color: '#8BBDB8',
    background: '#D5F0E8',
  },
  {
    id: 'neutral',
    label: 'Bình thường',
    emoji: '😐',
    color: '#AC9CC5',
    background: '#E8DDF5',
  },
  {
    id: 'sad',
    label: 'Buồn',
    emoji: '😔',
    color: '#8DAAD6',
    background: '#D8E5FF',
  },
  {
    id: 'stress',
    label: 'Căng thẳng',
    emoji: '😣',
    color: '#D88F9E',
    background: '#FFD5DF',
  },
];

export const categories = [
  'Cá nhân',
  'Học tập',
  'Công việc',
  'Bạn bè',
  'Gia đình',
  'Sức khỏe',
  'Ý tưởng',
];

export const getMood = (id) =>
  moods.find((item) => item.id === id) || moods[2];

export const formatDate = (value) => {
  const date = new Date(value);

  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

const daysAgo = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
};

// Chỉ khởi tạo khi chưa có dữ liệu lưu
export const sampleNotes = [
  {
    id: 'sample-1',
    title: 'Một ngày nhẹ nhàng',
    content: 'Hôm nay mình hoàn thành được những việc đã lên kế hoạch.',
    mood: 'happy',
    category: 'Cá nhân',
    important: true,
    createdAt: daysAgo(0),
  },
  {
    id: 'sample-2',
    title: 'Ý tưởng mới',
    content: 'Ghi lại một vài ý tưởng cho dự án sắp tới.',
    mood: 'calm',
    category: 'Ý tưởng',
    important: false,
    createdAt: daysAgo(1),
  },
  {
    id: 'sample-3',
    title: 'Kế hoạch học tập',
    content: 'Dành thời gian ôn lại kiến thức và hoàn thành bài tập.',
    mood: 'neutral',
    category: 'Học tập',
    important: false,
    createdAt: daysAgo(2),
  },
];