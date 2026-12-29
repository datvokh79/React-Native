
import { useCallback, useEffect, useState } from 'react';

import {
  layDanhSachLop,
  themLop,
  capNhatLop,
  xoaLop,
} from '../database/lopHocDB';

import { kiemTraLop } from '../utils/kiemTraDuLieu';

export default function useLopHoc() {
  const [danhSachLop, setDanhSachLop] = useState([]);
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState('');

  // Tải danh sách lớp.
  const taiDanhSach = useCallback(async () => {
    try {
      setLoi('');
      const duLieu = await layDanhSachLop();
      setDanhSachLop(duLieu);
    } catch (error) {
      setLoi(error.message || 'Không thể tải danh sách lớp.');
    } finally {
      setDangTai(false);
    }
  }, []);

  useEffect(() => {
    taiDanhSach();
  }, [taiDanhSach]);

  // Thêm lớp.
  const themMoi = async (tenLop) => {
    const kiemTra = kiemTraLop(tenLop);

    if (!kiemTra.hopLe) {
      throw new Error(kiemTra.thongBao);
    }

    try {
      const id = await themLop(tenLop);
      await taiDanhSach();
      return id;
    } catch (error) {
      if (String(error.message).includes('UNIQUE')) {
        throw new Error('Tên lớp này đã tồn tại.');
      }

      throw error;
    }
  };

  // Cập nhật lớp.
  const capNhat = async (id, tenLop) => {
    const kiemTra = kiemTraLop(tenLop);

    if (!kiemTra.hopLe) {
      throw new Error(kiemTra.thongBao);
    }

    try {
      await capNhatLop(id, tenLop);
      await taiDanhSach();
    } catch (error) {
      if (String(error.message).includes('UNIQUE')) {
        throw new Error('Tên lớp này đã tồn tại.');
      }

      throw error;
    }
  };

  // Xóa lớp.
  const xoa = async (id) => {
    await xoaLop(id);
    await taiDanhSach();
  };

  return {
    danhSachLop,
    dangTai,
    loi,
    taiDanhSach,
    themMoi,
    capNhat,
    xoa,
  };
}
