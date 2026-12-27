import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  Pressable,
  ScrollView,
  StatusBar,
  AppState,
  Alert,
  Keyboard,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';

import {
  colors,
  gradients,
  styles,
} from './GiaoDien';

import {
  sampleNotes,
  getMood,
} from './DuLieuMau';

import {
  loadNotes,
  saveNotes,
  loadDraft,
  saveDraft,
  clearDraft,
} from './LuuTru';

import ChonCamXuc from './ChonCamXuc';
import DanhSachGhiChu from './DanhSachGhiChu';
import SoanGhiChu from './SoanGhiChu';
import ThongKe from './ThongKe';
import TheGhiChu from './TheGhiChu';

// Khởi tạo bản nháp mới
const newDraft = (mood = 'happy') => ({
  id: null,
  title: '',
  content: '',
  mood,
  category: 'Cá nhân',
  important: false,
  createdAt: new Date().toISOString(),
});

// Danh sách thanh điều hướng
const tabs = [
  {
    id: 'home',
    label: 'Trang chủ',
    icon: 'home-outline',
  },
  {
    id: 'journal',
    label: 'Nhật ký',
    icon: 'book-outline',
  },
  {
    id: 'write',
    label: 'Viết',
    icon: 'create-outline',
  },
  {
    id: 'stats',
    label: 'Thống kê',
    icon: 'stats-chart-outline',
  },
];

// Trang trí nền bằng đường sóng
function Waves() {
  return (
    <View pointerEvents="none" style={s.wave}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
      >
        <Path
          d="M0 35 C75 100 125 0 210 42 S330 80 400 20 L400 100 L0 100 Z"
          fill="rgba(255,255,255,0.23)"
        />
      </Svg>
    </View>
  );
}

function MoodNote() {
  const [page, setPage] = useState('home');
  const [notes, setNotes] = useState([]);
  const [draft, setDraft] = useState(newDraft);
  const [selectedMood, setSelectedMood] = useState('happy');
  const [ready, setReady] = useState(false);
  const [importantOnly, setImportantOnly] = useState(false);

  const draftRef = useRef(draft);
  const pageRef = useRef(page);
  const previousPage = useRef('home');

  useEffect(() => {
    draftRef.current = draft;
  }, [draft]);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  // Đọc dữ liệu khi mở ứng dụng
  useEffect(() => {
    let active = true;

    const init = async () => {
      try {
        const saved = await loadNotes();
        const savedDraft = await loadDraft();

        if (!active) return;

        if (saved === null) {
          setNotes(sampleNotes);
          await saveNotes(sampleNotes);
        } else {
          setNotes(saved);
        }

        if (savedDraft && active) {
          setDraft(savedDraft);
          setPage('write');
        }
      } catch (error) {
        Alert.alert(
          'Thông báo',
          'Không thể đọc dữ liệu đã lưu.'
        );
      } finally {
        if (active) setReady(true);
      }
    };

    init();

    return () => {
      active = false;
    };
  }, []);

  // Lưu bản nháp khi chuyển ứng dụng xuống nền
  useEffect(() => {
    const sub = AppState.addEventListener(
      'change',
      (state) => {
        if (
          (state === 'background' ||
            state === 'inactive') &&
          pageRef.current === 'write'
        ) {
          saveDraft(draftRef.current).catch(() => {});
        }
      }
    );

    return () => sub.remove();
  }, []);

  // Tự động lưu sau khi người dùng ngừng nhập
  useEffect(() => {
    if (!ready || page !== 'write') return;

    const timer = setTimeout(() => {
      saveDraft(draft).catch(() => {});
    }, 600);

    return () => clearTimeout(timer);
  }, [draft, page, ready]);

  // Lưu danh sách ghi chú
  const persist = async (next) => {
    try {
      await saveNotes(next);
      setNotes(next);
      return true;
    } catch (error) {
      Alert.alert(
        'Lỗi',
        'Không thể lưu dữ liệu.'
      );
      return false;
    }
  };

  // Mở trang viết ghi chú mới
  const openNew = (mood = selectedMood) => {
    previousPage.current =
      page === 'write' ? 'home' : page;

    setDraft(newDraft(mood));
    setPage('write');
  };

  // Mở ghi chú để chỉnh sửa
  const editNote = (note) => {
    previousPage.current = page;
    setDraft({ ...note });
    setPage('write');
  };

  // Lưu ghi chú mới hoặc cập nhật
  const saveNote = async () => {
    if (!draft.title.trim() || !draft.content.trim()) {
      Alert.alert(
        'Thiếu thông tin',
        'Hãy nhập tiêu đề và nội dung.'
      );
      return;
    }

    const note = {
      ...draft,
      id: draft.id ||
        `${Date.now()}-${Math.random()
          .toString(36).slice(2, 7)}`,
      title: draft.title.trim(),
      content: draft.content.trim(),
    };

    const next = draft.id
      ? notes.map((n) =>
          n.id === draft.id ? note : n
        )
      : [note, ...notes];

    if (await persist(next)) {
      Keyboard.dismiss();
      setPage('journal');
      setImportantOnly(false);
      await clearDraft();
      setDraft(newDraft());
    }
  };

  // Xử lý khi rời trang viết
  const cancelWrite = () => {
    Alert.alert(
      'Rời trang soạn',
      'Bạn muốn giữ bản nháp hay hủy thay đổi?',
      [
        {
          text: 'Tiếp tục viết',
          style: 'cancel',
        },
        {
          text: 'Hủy bản nháp',
          style: 'destructive',
          onPress: async () => {
            Keyboard.dismiss();
            setPage(previousPage.current);
            await clearDraft();
            setDraft(newDraft());
          },
        },
        {
          text: 'Giữ bản nháp',
          onPress: async () => {
            await saveDraft(draft);
            Keyboard.dismiss();
            setPage(previousPage.current);
          },
        },
      ]
    );
  };

  // Xóa ghi chú
  const deleteNote = (id) => {
    persist(
      notes.filter((n) => n.id !== id)
    );
  };

  // Đánh dấu hoặc bỏ đánh dấu quan trọng
  const toggleImportant = (id) => {
    persist(
      notes.map((n) =>
        n.id === id
          ? { ...n, important: !n.important }
          : n
      )
    );
  };

  // Chuyển màn hình
  const navigate = (id) => {
    if (id === page) return;

    if (page === 'write') {
      saveDraft(draft).catch(() => {});
      Keyboard.dismiss();
    }

    if (id === 'write') {
      openNew();
    } else {
      setPage(id);
    }
  };

  const currentMood = getMood(selectedMood);

  const gradient = page === 'home'
    ? gradients.home
    : page === 'stats'
      ? gradients.stats
      : gradients.journal;

  if (!ready) {
    return (
      <LinearGradient
        colors={gradients.home}
        style={s.loading}
      >
        <ActivityIndicator color={colors.purple} />
        <Text style={styles.title}>MoodNote</Text>
        <Text style={styles.subtitle}>
          Đang tải nhật ký...
        </Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={gradient} style={s.root}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <Waves />

      {/* Vùng nội dung chính */}
      <SafeAreaView edges={['top']} style={s.main}>

        {/* Trang chủ */}
        {page === 'home' && (
          <ScrollView
            style={s.main}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            <View style={s.brandRow}>
              <View style={s.brandIcon}>
                <Ionicons
                  name="heart"
                  size={22}
                  color={colors.purple}
                />
              </View>

              <Text style={s.brand}>MoodNote</Text>
            </View>

            <Text style={styles.title}>
              Không gian cảm xúc
            </Text>

            <Text
              style={[styles.subtitle, { marginTop: 5 }]}
            >
              Một nơi nhỏ để lưu lại mỗi ngày.
            </Text>

            <View
              style={[styles.glassCard, { marginTop: 22 }]}
            >
              <Text style={s.centerTitle}>
                Hôm nay bạn cảm thấy thế nào?
              </Text>

              <ChonCamXuc
                value={selectedMood}
                onChange={setSelectedMood}
              />

              <Pressable
                onPress={() => openNew(selectedMood)}
                style={s.moodButton}
              >
                <Text style={s.moodButtonText}>
                  {currentMood.emoji}  Viết ghi chú
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={18}
                  color="#FFFFFF"
                />
              </Pressable>
            </View>

            <View style={s.sectionRow}>
              <Text style={styles.sectionTitle}>
                Ghi chú gần đây
              </Text>

              <Pressable
                onPress={() => {
                  setImportantOnly(false);
                  setPage('journal');
                }}
              >
                <Text style={s.link}>Xem tất cả</Text>
              </Pressable>
            </View>

            {notes.length === 0 && (
              <Text style={styles.subtitle}>
                Chưa có ghi chú nào.
              </Text>
            )}

            {[...notes]
              .sort((a, b) =>
                new Date(b.createdAt) -
                new Date(a.createdAt)
              )
              .slice(0, 3)
              .map((note) => (
                <TheGhiChu
                  key={note.id}
                  note={note}
                  onEdit={editNote}
                  onDelete={deleteNote}
                  onImportant={toggleImportant}
                />
              ))}
          </ScrollView>
        )}

        {/* Màn hình nhật ký */}
        {page === 'journal' && (
          <View style={s.journalScreen}>
            <Text style={s.journalTitle}>
              Nhật ký của bạn
            </Text>

            <View style={s.filterRow}>
              {['Tất cả', 'Quan trọng'].map((label, i) => {
                const active = importantOnly === (i === 1);

                return (
                  <Pressable
                    key={label}
                    onPress={() => setImportantOnly(i === 1)}
                    style={[
                      s.filter,
                      active && s.filterActive,
                    ]}
                  >
                    <Text
                      style={[
                        s.filterText,
                        active && s.filterActiveText,
                      ]}
                    >
                      {label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={s.journalList}>
              <DanhSachGhiChu
                notes={notes}
                onlyImportant={importantOnly}
                onEdit={editNote}
                onDelete={deleteNote}
                onImportant={toggleImportant}
              />
            </View>
          </View>
        )}

        {/* Màn hình soạn ghi chú */}
        {page === 'write' && (
          <SoanGhiChu
            draft={draft}
            onChange={setDraft}
            onSave={saveNote}
            onCancel={cancelWrite}
          />
        )}

        {/* Màn hình thống kê */}
        {page === 'stats' && (
          <ThongKe notes={notes} />
        )}

      </SafeAreaView>

      {/* Thanh điều hướng nằm ngoài vùng cuộn */}
      <SafeAreaView
        edges={['bottom']}
        style={s.navSafe}
      >
        <View style={s.nav}>
          {tabs.map((tab) => {
            const active = page === tab.id;

            return (
              <Pressable
                key={tab.id}
                onPress={() => navigate(tab.id)}
                style={s.navItem}
              >
                <View
                  style={[
                    s.navIcon,
                    active && {
                      backgroundColor: colors.purple,
                    },
                  ]}
                >
                  <Ionicons
                    name={tab.icon}
                    size={22}
                    color={
                      active ? '#FFFFFF' : colors.muted
                    }
                  />
                </View>

                <Text
                  style={[
                    s.navLabel,
                    active && {
                      color: colors.purple,
                      fontWeight: '700',
                    },
                  ]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MoodNote />
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  root: {
    flex: 1,
  },

  main: {
    flex: 1,
    minHeight: 0,
  },

  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  wave: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 130,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 22,
  },

  brandIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.glassStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },

  brand: {
    fontSize: 23,
    fontWeight: '700',
    fontStyle: 'italic',
    color: colors.purple,
  },

  centerTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
  },

  moodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: colors.purple,
    borderRadius: 28,
    paddingVertical: 14,
    marginTop: 10,
  },

  moodButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  link: {
    fontSize: 13,
    color: colors.purple,
    fontWeight: '600',
    marginBottom: 12,
  },

  // Bố cục nhật ký
  journalScreen: {
    flex: 1,
    minHeight: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
  },

  journalTitle: {
    fontSize: 26,
    lineHeight: 34,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },

  journalList: {
    flex: 1,
    minHeight: 0,
  },

  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    marginBottom: 10,
    flexShrink: 0,
  },

  filter: {
    minHeight: 38,
    borderRadius: 24,
    backgroundColor: colors.glassStrong,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterActive: {
    backgroundColor: colors.coral,
  },

  filterText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: colors.text,
  },

  filterActiveText: {
    color: colors.white,
    fontWeight: '600',
  },

  // Thanh điều hướng
  navSafe: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 6,
  },

  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.78)',
    borderRadius: 32,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 8,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },

  navIcon: {
    width: 39,
    height: 39,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navLabel: {
    fontSize: 10,
    color: colors.muted,
  },
});