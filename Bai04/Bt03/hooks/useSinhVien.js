
import { useCallback, useEffect, useState } from 'react';

import {
  layDanhSachSinhVien,
  themSinhVien,
  capNhatSinhVien,
  xoaSinhVien,
  timKiemSinhVien,
  locTheoLop,
  sapXepSinhVien,
} from '../database/sinhVienDB';

import { kiemTraSinhVien } from '../utils/kiemTraDuLieu';

export default function useSinhVien() {
  const [danhSachSinhVien, setDanhSachSinhVien] = useState([]);
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState('');

  const [tuKhoa, setTuKhoa] = useState('');
  const [lopDangChon, setLopDangChon] = useState(null);
  const [cotSapXep, setCotSapXep] = useState('fullname');
  const [thuTu, setThuTu] = useState('ASC');

  // Tải dữ liệu sinh viên.
  const taiDanhSach = useCallback(async () => {
    try {
      setDangTai(true);
      setLoi('');

      let duLieu;

      if (tuKhoa.trim()) {
        duLieu = await timKiemSinhVien(tuKhoa);
      } else if (lopDangChon !== null) {
        duLieu = await locTheoLop(lopDangChon);
      } else {
        duLieu = await layDanhSachSinhVien();
      }

      // Sắp xếp trên danh sách đã lọc.
      const heSo = thuTu === 'DESC' ? -1 : 1;

      duLieu = [...duLieu].sort((a, b) => {
        let giaTriA = a[cotSapXep];
        let giaTriB = b[cotSapXep];

        if (cotSapXep === 'score') {
          giaTriA = Number(giaTriA);
          giaTriB = Number(giaTriB);
        } else {
          giaTriA = String(giaTriA || '').toLowerCase();
          giaTriB = String(giaTriB || '').toLowerCase();
        }

        if (giaTriA < giaTriB) return -1 * heSo;
        if (giaTriA > giaTriB) return 1 * heSo;

        return 0;
      });

      setDanhSachSinhVien(duLieu);
      return duLieu;
    } catch (error) {
      setLoi(error.message || 'Không thể tải danh sách sinh viên.');
      return [];
    } finally {
      setDangTai(false);
    }
  }, [tuKhoa, lopDangChon, cotSapXep, thuTu]);

  useEffect(() => {
    taiDanhSach();
  }, [taiDanhSach]);

  // Thêm sinh viên.
  const themMoi = async (sinhVien) => {
    const kiemTra = kiemTraSinhVien(sinhVien);

    if (!kiemTra.hopLe) {
      throw new Error(kiemTra.thongBao);
    }

    try {
      const id = await themSinhVien(sinhVien);
      await taiDanhSach();

      return id;
    } catch (error) {
      if (String(error.message).includes('UNIQUE')) {
        throw new Error('Mã sinh viên đã tồn tại.');
      }

      throw error;
    }
  };

  // Sửa thông tin sinh viên.
  const capNhat = async (id, sinhVien) => {
    const kiemTra = kiemTraSinhVien(sinhVien);

    if (!kiemTra.hopLe) {
      throw new Error(kiemTra.thongBao);
    }

    try {
      await capNhatSinhVien(id, sinhVien);
      await taiDanhSach();
    } catch (error) {
      if (String(error.message).includes('UNIQUE')) {
        throw new Error('Mã sinh viên đã tồn tại.');
      }

      throw error;
    }
  };

  // Xóa sinh viên.
  const xoa = async (id) => {
    await xoaSinhVien(id);
    await taiDanhSach();
  };

  // Tìm kiếm.
  const timKiem = (giaTri) => {
    setTuKhoa(giaTri);
  };

  // Lọc theo lớp.
  const locLop = (id) => {
    setLopDangChon(id);
  };

  // Thay đổi cách sắp xếp.
  const sapXep = (cot, chieu = 'ASC') => {
    setCotSapXep(cot);
    setThuTu(chieu);
  };

  return {
    danhSachSinhVien,
    dangTai,
    loi,

    tuKhoa,
    lopDangChon,
    cotSapXep,
    thuTu,

    taiDanhSach,
    themMoi,
    capNhat,
    xoa,

    timKiem,
    locLop,
    sapXep,
  };
}
