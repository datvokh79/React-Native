
export const danhMuc = [
  {
    id: 'work',
    name: 'Công việc',
    color: '#B65C42',
    background: '#F0DED5',
    icon: 'briefcase-outline',
  },
  {
    id: 'study',
    name: 'Học tập',
    color: '#647A91',
    background: '#E0E8EF',
    icon: 'book-open-outline',
  },
  {
    id: 'idea',
    name: 'Ý tưởng',
    color: '#A47B3C',
    background: '#F1E8D2',
    icon: 'lightbulb-outline',
  },
  {
    id: 'personal',
    name: 'Cá nhân',
    color: '#758466',
    background: '#E4E9DD',
    icon: 'account-outline',
  },
  {
    id: 'other',
    name: 'Khác',
    color: '#817C8C',
    background: '#EAE7EF',
    icon: 'dots-horizontal',
  },
];

export const layDanhMuc = (id) => {
  return danhMuc.find((item) => item.id === id) || danhMuc[4];
};
