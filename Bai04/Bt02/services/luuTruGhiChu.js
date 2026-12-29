import * as FileSystem from 'expo-file-system';

// ==========================================
// 1. KHỞI TẠO ĐƯỜNG DẪN LƯU TRỮ
// ==========================================

const THU_MUC_LUU = FileSystem.documentDirectory;
const DUONG_DAN_GHI_CHU = `${THU_MUC_LUU}notes.json`;
const DUONG_DAN_SAO_LUU = `${THU_MUC_LUU}notes_backup.json`;

// Dữ liệu mặc định
const duLieuMacDinh = [];

// ==========================================
// 2. KIỂM TRA CẤU TRÚC DỮ LIỆU
// ==========================================

const kiemTraDuLieu = (duLieu) => {
  if (!Array.isArray(duLieu)) {
    return false;
  }

  return duLieu.every((ghiChu) => {
    return (
      ghiChu &&
      typeof ghiChu === 'object' &&
      !Array.isArray(ghiChu) &&
      typeof ghiChu.id === 'string' &&
      typeof ghiChu.title === 'string' &&
      typeof ghiChu.content === 'string' &&
      typeof ghiChu.category === 'string' &&
      typeof ghiChu.updatedAt === 'string'
    );
  });
};

// ==========================================
// 3. HÀM HỖ TRỢ KIỂM TRA / ĐỌC / GHI FILE
// ==========================================

const kiemTraTepTonTai = async (duongDan) => {
  const thongTin = await FileSystem.getInfoAsync(duongDan);
  return thongTin.exists;
};

const docTepJson = async (duongDan) => {
  const tonTai = await kiemTraTepTonTai(duongDan);
  if (!tonTai) {
    return null;
  }

  const noiDung = await FileSystem.readAsStringAsync(duongDan, {
    encoding: FileSystem.EncodingType.UTF8,
  });

  if (!noiDung || !noiDung.trim()) {
    throw new Error('Tệp dữ liệu đang trống.');
  }

  try {
    return JSON.parse(noiDung);
  } catch (error) {
    throw new Error('Không thể phân tích dữ liệu JSON.');
  }
};

const ghiTepJson = async (duongDan, duLieu) => {
  const noiDung = JSON.stringify(duLieu, null, 2);

  try {
    await FileSystem.writeAsStringAsync(duongDan, noiDung, {
      encoding: FileSystem.EncodingType.UTF8,
    });
    return true;
  } catch (error) {
    console.error('Lỗi ghi file JSON:', error);
    throw new Error('Không thể ghi dữ liệu vào tệp.');
  }
};

// ==========================================
// 4. ĐỌC DANH SÁCH GHI CHÚ
// ==========================================

export const docDanhSachGhiChu = async () => {
  try {
    const tonTai = await kiemTraTepTonTai(DUONG_DAN_GHI_CHU);

    // Nếu chưa có file thì tạo file rỗng
    if (!tonTai) {
      await ghiTepJson(DUONG_DAN_GHI_CHU, duLieuMacDinh);
      return [];
    }

    const duLieu = await docTepJson(DUONG_DAN_GHI_CHU);

    if (!kiemTraDuLieu(duLieu)) {
      throw new Error('Cấu trúc dữ liệu ghi chú không hợp lệ.');
    }

    return duLieu;
  } catch (error) {
    console.error('Lỗi đọc ghi chú:', error);
    throw new Error(error.message || 'Không thể đọc dữ liệu ghi chú.');
  }
};

// ==========================================
// 5. LƯU DANH SÁCH GHI CHÚ
// ==========================================

export const luuDanhSachGhiChu = async (danhSach) => {
  if (!kiemTraDuLieu(danhSach)) {
    throw new Error('Danh sách ghi chú không hợp lệ.');
  }

  try {
    await ghiTepJson(DUONG_DAN_GHI_CHU, danhSach);
    return true;
  } catch (error) {
    console.error('Lỗi lưu ghi chú:', error);
    throw new Error(error.message || 'Không thể lưu dữ liệu ghi chú.');
  }
};

// ==========================================
// 6. SAO LƯU DỮ LIỆU
// ==========================================

export const saoLuuGhiChu = async () => {
  try {
    const tonTai = await kiemTraTepTonTai(DUONG_DAN_GHI_CHU);
    if (!tonTai) {
      throw new Error('Chưa có dữ liệu ghi chú để sao lưu.');
    }

    const duLieu = await docTepJson(DUONG_DAN_GHI_CHU);

    if (!kiemTraDuLieu(duLieu)) {
      throw new Error('Dữ liệu ghi chú không hợp lệ.');
    }

    await ghiTepJson(DUONG_DAN_SAO_LUU, duLieu);

    return {
      success: true,
      count: duLieu.length,
    };
  } catch (error) {
    console.error('Lỗi sao lưu:', error);
    throw new Error(error.message || 'Sao lưu dữ liệu thất bại.');
  }
};

// ==========================================
// 7. KHÔI PHỤC DỮ LIỆU
// ==========================================

export const khoiPhucGhiChu = async () => {
  try {
    const tonTai = await kiemTraTepTonTai(DUONG_DAN_SAO_LUU);
    if (!tonTai) {
      throw new Error('Không tìm thấy tệp sao lưu.');
    }

    const duLieu = await docTepJson(DUONG_DAN_SAO_LUU);

    if (!kiemTraDuLieu(duLieu)) {
      throw new Error('Dữ liệu sao lưu không hợp lệ.');
    }

    await ghiTepJson(DUONG_DAN_GHI_CHU, duLieu);

    return {
      success: true,
      count: duLieu.length,
      data: duLieu,
    };
  } catch (error) {
    console.error('Lỗi khôi phục:', error);
    throw new Error(error.message || 'Khôi phục dữ liệu thất bại.');
  }
};

// ==========================================
// 8. XÓA TOÀN BỘ DỮ LIỆU CHÍNH
// ==========================================

export const xoaDanhSachGhiChu = async () => {
  try {
    const tonTai = await kiemTraTepTonTai(DUONG_DAN_GHI_CHU);
    if (tonTai) {
      await FileSystem.deleteAsync(DUONG_DAN_GHI_CHU, { idempotent: true });
    }

    await ghiTepJson(DUONG_DAN_GHI_CHU, duLieuMacDinh);
    return true;
  } catch (error) {
    console.error('Lỗi xóa ghi chú:', error);
    throw new Error(error.message || 'Không thể xóa dữ liệu ghi chú.');
  }
};

// ==========================================
// 9. KIỂM TRA TRẠNG THÁI FILE
// ==========================================

export const kiemTraTepDuLieu = async () => {
  const coTepGhiChu = await kiemTraTepTonTai(DUONG_DAN_GHI_CHU);
  const coTepSaoLuu = await kiemTraTepTonTai(DUONG_DAN_SAO_LUU);

  return {
    coTepGhiChu,
    coTepSaoLuu,
    tenTepGhiChu: 'notes.json',
    tenTepSaoLuu: 'notes_backup.json',
  };
};