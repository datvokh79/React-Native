
import { useState, useEffect, useMemo, useCallback } from 'react';

import {
  docDanhSachGhiChu,
  luuDanhSachGhiChu,
  saoLuuGhiChu,
  khoiPhucGhiChu,
  xoaDanhSachGhiChu,
} from '../services/luuTruGhiChu';

import { layThoiGianHienTai } from '../utils/dinhDangNgay';

// Quản lý toàn bộ dữ liệu ghi chú của ứng dụng
export default function useGhiChu() {
  const [danhSach, setDanhSach] = useState([]);
  const [tuKhoa, setTuKhoa] = useState('');
  const [danhMucDangChon, setDanhMucDangChon] = useState('all');

  const [dangTai, setDangTai] = useState(true);
  const [dangXuLy, setDangXuLy] = useState(false);
  const [loi, setLoi] = useState('');

  // Đọc dữ liệu từ file JSON
  const taiLaiDuLieu = useCallback(async () => {
    setDangTai(true);
    setLoi('');

    try {
      const duLieu = await docDanhSachGhiChu();

      setDanhSach(duLieu);
      return duLieu;
    } catch (error) {
      setLoi(error.message || 'Không thể đọc dữ liệu ghi chú.');
      throw error;
    } finally {
      setDangTai(false);
    }
  }, []);

  // Tự động đọc dữ liệu khi ứng dụng khởi động
  useEffect(() => {
    taiLaiDuLieu().catch(() => {
      // Lỗi đã được lưu trong state loi
    });
  }, [taiLaiDuLieu]);

  // Lưu danh sách mới vào file và cập nhật giao diện
  const dongBoDuLieu = useCallback(async (duLieuMoi) => {
    await luuDanhSachGhiChu(duLieuMoi);
    setDanhSach(duLieuMoi);
  }, []);

  // Tạo mã riêng cho từng ghi chú
  const taoMaGhiChu = () => {
    return `NOTE-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 7)}`;
  };

  // Thêm ghi chú mới
  const themGhiChu = useCallback(async (thongTin) => {
    if (!thongTin?.title?.trim()) {
      throw new Error('Tiêu đề ghi chú không được để trống.');
    }

    if (!thongTin?.content?.trim()) {
      throw new Error('Nội dung ghi chú không được để trống.');
    }

    if (!thongTin?.category) {
      throw new Error('Vui lòng chọn danh mục ghi chú.');
    }

    setDangXuLy(true);
    setLoi('');

    try {
      const ghiChuMoi = {
        id: taoMaGhiChu(),
        title: thongTin.title.trim(),
        content: thongTin.content.trim(),
        category: thongTin.category,
        updatedAt: layThoiGianHienTai(),
      };

      const danhSachMoi = [ghiChuMoi, ...danhSach];

      await dongBoDuLieu(danhSachMoi);

      return ghiChuMoi;
    } catch (error) {
      setLoi(error.message || 'Không thể thêm ghi chú.');
      throw error;
    } finally {
      setDangXuLy(false);
    }
  }, [danhSach, dongBoDuLieu]);

  // Chỉnh sửa ghi chú theo ID
  const suaGhiChu = useCallback(async (id, thongTin) => {
    if (!id) {
      throw new Error('Không tìm thấy mã ghi chú.');
    }

    if (!thongTin?.title?.trim()) {
      throw new Error('Tiêu đề ghi chú không được để trống.');
    }

    if (!thongTin?.content?.trim()) {
      throw new Error('Nội dung ghi chú không được để trống.');
    }

    if (!thongTin?.category) {
      throw new Error('Vui lòng chọn danh mục ghi chú.');
    }

    setDangXuLy(true);
    setLoi('');

    try {
      const tonTai = danhSach.some((item) => item.id === id);

      if (!tonTai) {
        throw new Error('Ghi chú không tồn tại hoặc đã bị xóa.');
      }

      const danhSachMoi = danhSach.map((item) => {
        if (item.id !== id) return item;

        return {
          ...item,
          title: thongTin.title.trim(),
          content: thongTin.content.trim(),
          category: thongTin.category,
          updatedAt: layThoiGianHienTai(),
        };
      });

      await dongBoDuLieu(danhSachMoi);

      return danhSachMoi.find((item) => item.id === id);
    } catch (error) {
      setLoi(error.message || 'Không thể chỉnh sửa ghi chú.');
      throw error;
    } finally {
      setDangXuLy(false);
    }
  }, [danhSach, dongBoDuLieu]);

  // Xóa một ghi chú
  const xoaGhiChu = useCallback(async (id) => {
    if (!id) {
      throw new Error('Không tìm thấy mã ghi chú.');
    }

    setDangXuLy(true);
    setLoi('');

    try {
      const danhSachMoi = danhSach.filter(
        (item) => item.id !== id
      );

      if (danhSachMoi.length === danhSach.length) {
        throw new Error('Ghi chú không tồn tại.');
      }

      await dongBoDuLieu(danhSachMoi);

      return true;
    } catch (error) {
      setLoi(error.message || 'Không thể xóa ghi chú.');
      throw error;
    } finally {
      setDangXuLy(false);
    }
  }, [danhSach, dongBoDuLieu]);

  // Xóa toàn bộ ghi chú chính
  const xoaTatCaGhiChu = useCallback(async () => {
    setDangXuLy(true);
    setLoi('');

    try {
      await xoaDanhSachGhiChu();
      setDanhSach([]);

      return true;
    } catch (error) {
      setLoi(error.message || 'Không thể xóa dữ liệu.');
      throw error;
    } finally {
      setDangXuLy(false);
    }
  }, []);

  // Sao lưu dữ liệu
  const saoLuuDuLieu = useCallback(async () => {
    setDangXuLy(true);
    setLoi('');

    try {
      await saoLuuGhiChu();

      return {
        success: true,
        count: danhSach.length,
      };
    } catch (error) {
      setLoi(error.message || 'Không thể sao lưu dữ liệu.');
      throw error;
    } finally {
      setDangXuLy(false);
    }
  }, [danhSach.length]);

  // Khôi phục dữ liệu từ bản sao lưu
  const khoiPhucDuLieu = useCallback(async () => {
    setDangXuLy(true);
    setLoi('');

    try {
      const ketQua = await khoiPhucGhiChu();

      const duLieuKhoiPhuc = Array.isArray(ketQua)
        ? ketQua
        : ketQua?.data;

      if (!Array.isArray(duLieuKhoiPhuc)) {
        throw new Error('Dữ liệu sao lưu không hợp lệ.');
      }

      setDanhSach(duLieuKhoiPhuc);

      return {
        success: true,
        count: duLieuKhoiPhuc.length,
      };
    } catch (error) {
      setLoi(error.message || 'Không thể khôi phục dữ liệu.');
      throw error;
    } finally {
      setDangXuLy(false);
    }
  }, []);

  // Tìm kiếm và lọc ghi chú
  const ghiChuHienThi = useMemo(() => {
    const tuKhoaChuanHoa = tuKhoa.trim().toLowerCase();

    return danhSach.filter((item) => {
      const khopTuKhoa =
        item.title.toLowerCase().includes(tuKhoaChuanHoa) ||
        item.content.toLowerCase().includes(tuKhoaChuanHoa);

      const khopDanhMuc =
        danhMucDangChon === 'all' ||
        item.category === danhMucDangChon;

      return khopTuKhoa && khopDanhMuc;
    });
  }, [danhSach, tuKhoa, danhMucDangChon]);

  // Thống kê số lượng ghi chú theo danh mục
  const thongKeDanhMuc = useMemo(() => {
    return {
      all: danhSach.length,
      work: danhSach.filter((item) => item.category === 'work').length,
      study: danhSach.filter((item) => item.category === 'study').length,
      idea: danhSach.filter((item) => item.category === 'idea').length,
      personal: danhSach.filter((item) => item.category === 'personal').length,
      other: danhSach.filter((item) => item.category === 'other').length,
    };
  }, [danhSach]);

  // Xóa thông báo lỗi
  const xoaLoi = useCallback(() => {
    setLoi('');
  }, []);

  return {
    danhSach,
    tuKhoa,
    setTuKhoa,
    danhMucDangChon,
    setDanhMucDangChon,

    ghiChuHienThi,
    thongKeDanhMuc,

    dangTai,
    dangXuLy,
    loi,

    taiLaiDuLieu,
    themGhiChu,
    suaGhiChu,
    xoaGhiChu,
    xoaTatCaGhiChu,

    saoLuuDuLieu,
    khoiPhucDuLieu,

    xoaLoi,
  };
}
