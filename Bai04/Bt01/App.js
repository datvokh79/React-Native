
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import {
  Provider as PaperProvider,
  Button,
  Dialog,
  Portal,
  Snackbar,
} from 'react-native-paper';

import useCaiDat from './hooks/useCaiDat';
import { mauSac, coChu } from './utils/mauSac';
import { ngonNgu } from './utils/ngonNgu';

import TheThongTin from './components/TheThongTin';
import TheGiaoDien from './components/TheGiaoDien';
import MucCaiDat from './components/MucCaiDat';
import ChuyenDoi from './components/ChuyenDoi';

export default function App() {
  const {
    settings,
    updateSetting,
    saveSettings,
    resetSettings,
    isDirty,
    loading,
  } = useCaiDat();

  const [hienXacNhan, setHienXacNhan] = useState(false);
  const [thongBao, setThongBao] = useState('');
  const [dangLuu, setDangLuu] = useState(false);

  const colors = mauSac[settings.theme] || mauSac.dark;
  const font = coChu[settings.fontSize] || coChu.medium;
  const t = ngonNgu[settings.language] || ngonNgu.vi;

  const styles = taoStyle(colors, font);

  // Lưu cài đặt
  const xuLyLuu = async () => {
    if (dangLuu) return;

    setDangLuu(true);

    try {
      const thanhCong = await saveSettings();

      setThongBao(
        thanhCong ? t.saved : t.error
      );
    } catch (error) {
      setThongBao(t.error);
    } finally {
      setDangLuu(false);
    }
  };

  // Khôi phục cài đặt mặc định
  const xuLyDatLai = async () => {
    if (dangLuu) return;

    setHienXacNhan(false);
    setDangLuu(true);

    try {
      const thanhCong = await resetSettings();

      setThongBao(
        thanhCong ? t.resetSuccess : t.error
      );
    } catch (error) {
      setThongBao(t.error);
    } finally {
      setDangLuu(false);
    }
  };

  // Màn hình chờ tải dữ liệu
  if (loading) {
    return (
      <SafeAreaProvider>
        <PaperProvider>
          <SafeAreaView
            edges={['top', 'bottom', 'left', 'right']}
            style={[
              styles.safeArea,
              styles.loadingContainer,
            ]}
          >
            <ActivityIndicator
              size="large"
              color={colors.primary}
            />

            <Text style={styles.loadingText}>
              {t.loading}
            </Text>
          </SafeAreaView>
        </PaperProvider>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <PaperProvider>
        <SafeAreaView
          edges={['top', 'bottom', 'left', 'right']}
          style={styles.safeArea}
        >
          <KeyboardAvoidingView
            style={styles.container}
            behavior={
              Platform.OS === 'ios'
                ? 'padding'
                : undefined
            }
          >
            {/* PHẦN ĐẦU ỨNG DỤNG */}
            <View style={styles.header}>
              <View style={styles.brand}>
                <View style={styles.logo}>
                  <Text style={styles.logoText}>
                    N
                  </Text>
                </View>

                <Text style={styles.brandName}>
                  NEXORA
                </Text>
              </View>

              <View style={styles.statusBadge}>
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor: isDirty
                        ? colors.danger
                        : colors.success,
                    },
                  ]}
                />

                <Text style={styles.statusText}>
                  {isDirty
                    ? t.unsaved
                    : t.savedLabel}
                </Text>
              </View>
            </View>

            {/* NỘI DUNG CÓ THỂ CUỘN */}
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="on-drag"
            >
              {/* TIÊU ĐỀ */}
              <View style={styles.intro}>
                <Text style={styles.pageTitle}>
                  {t.title}
                </Text>

                <Text style={styles.description}>
                  {t.description}
                </Text>
              </View>

              {/* THÔNG TIN CÁ NHÂN */}
              <TheThongTin
                settings={settings}
                updateSetting={updateSetting}
                colors={colors}
                font={font}
                t={t}
              />

              {/* GIAO DIỆN */}
              <TheGiaoDien
                theme={settings.theme}
                updateSetting={updateSetting}
                colors={colors}
                font={font}
                t={t}
              />

              {/* TÙY CHỌN CÁ NHÂN */}
              <MucCaiDat
                settings={settings}
                updateSetting={updateSetting}
                colors={colors}
                font={font}
                t={t}
              />

              {/* THÔNG BÁO */}
              <ChuyenDoi
                value={settings.notifications}
                onValueChange={(value) =>
                  updateSetting('notifications', value)
                }
                colors={colors}
                font={font}
                t={t}
              />

              {/* KHÔI PHỤC MẶC ĐỊNH */}
              <View style={styles.resetArea}>
                <Button
                  mode="outlined"
                  icon="restore"
                  onPress={() => setHienXacNhan(true)}
                  disabled={dangLuu}
                  textColor={colors.danger}
                  style={[
                    styles.resetButton,
                    { borderColor: colors.danger },
                  ]}
                  contentStyle={styles.buttonContent}
                  labelStyle={styles.buttonLabel}
                >
                  {t.reset}
                </Button>

                <Text style={styles.resetDescription}>
                  {t.resetDesc}
                </Text>
              </View>

              {/* LƯU CÀI ĐẶT */}
              <View style={styles.saveArea}>
                <Button
                  mode="contained"
                  icon="content-save"
                  loading={dangLuu}
                  disabled={!isDirty || dangLuu}
                  onPress={xuLyLuu}
                  buttonColor={colors.primary}
                  textColor="#FFFFFF"
                  style={styles.saveButton}
                  contentStyle={styles.buttonContent}
                  labelStyle={styles.buttonLabel}
                >
                  {t.save}
                </Button>

                <Text style={styles.unsavedText}>
                  {isDirty
                    ? t.pendingLabel
                    : t.savedLabel}
                </Text>
              </View>

              {/* CHÂN TRANG */}
              <View style={styles.footer}>
                <Text style={styles.footerText}>
                  {t.footer}
                </Text>

                <Text style={styles.footerBrand}>
                  NEXORA
                </Text>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>

          {/* HỘP THOẠI XÁC NHẬN */}
          <Portal>
            <Dialog
              visible={hienXacNhan}
              onDismiss={() => setHienXacNhan(false)}
              style={styles.dialog}
            >
              <Dialog.Title
                style={[
                  styles.dialogTitle,
                  { color: colors.text },
                ]}
              >
                {t.resetTitle}
              </Dialog.Title>

              <Dialog.Content>
                <Text style={styles.dialogMessage}>
                  {t.resetMessage}
                </Text>
              </Dialog.Content>

              <Dialog.Actions>
                <Button
                  textColor={colors.secondary}
                  onPress={() => setHienXacNhan(false)}
                  labelStyle={styles.dialogButtonLabel}
                >
                  {t.cancel}
                </Button>

                <Button
                  textColor={colors.danger}
                  onPress={xuLyDatLai}
                  disabled={dangLuu}
                  labelStyle={styles.dialogButtonLabel}
                >
                  {t.confirm}
                </Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>

          {/* THÔNG BÁO */}
          <Snackbar
            visible={Boolean(thongBao)}
            onDismiss={() => setThongBao('')}
            duration={2500}
            style={{
              backgroundColor: colors.elevated,
            }}
          >
            <Text
              style={{
                color: colors.text,
                fontSize: font.normal,
              }}
            >
              {thongBao}
            </Text>
          </Snackbar>
        </SafeAreaView>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

/* =====================================
   STYLE GIAO DIỆN NEXORA
===================================== */

function taoStyle(colors, font) {
  return {
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },

    container: {
      flex: 1,
    },

    loadingContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },

    loadingText: {
      marginTop: 16,
      color: colors.secondary,
      fontSize: font.normal,
    },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 16,
    },

    brand: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },

    logo: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },

    logoText: {
      color: '#FFFFFF',
      fontSize: 24,
      fontWeight: '900',
    },

    brandName: {
      color: colors.text,
      fontSize: 17,
      fontWeight: '900',
      letterSpacing: 1.5,
    },

    statusBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: 20,
      gap: 6,
    },

    statusDot: {
      width: 7,
      height: 7,
      borderRadius: 10,
    },

    statusText: {
      color: colors.secondary,
      fontSize: font.small,
      fontWeight: '600',
    },

    scrollView: {
      flex: 1,
    },

    scrollContent: {
      paddingHorizontal: 20,
      paddingBottom: 100,
      flexGrow: 1,
    },

    intro: {
      marginTop: 12,
      marginBottom: 24,
    },

    pageTitle: {
      color: colors.text,
      fontSize: font.heading,
      fontWeight: '800',
      letterSpacing: -0.5,
    },

    description: {
      color: colors.secondary,
      fontSize: font.normal,
      marginTop: 7,
      lineHeight: font.normal * 1.5,
    },

    resetArea: {
      marginTop: 24,
      alignItems: 'center',
    },

    resetButton: {
      borderRadius: 12,
      width: '100%',
    },

    buttonContent: {
      minHeight: 48,
    },

    buttonLabel: {
      fontSize: font.normal,
      fontWeight: '600',
    },

    resetDescription: {
      color: colors.secondary,
      fontSize: font.small,
      marginTop: 9,
      textAlign: 'center',
      lineHeight: font.small * 1.5,
    },

    saveArea: {
      marginTop: 20,
      alignItems: 'center',
    },

    saveButton: {
      borderRadius: 14,
      width: '100%',
    },

    unsavedText: {
      color: colors.secondary,
      fontSize: font.small,
      marginTop: 10,
    },

    footer: {
      alignItems: 'center',
      marginTop: 36,
      paddingTop: 20,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },

    footerText: {
      color: colors.secondary,
      fontSize: font.small,
    },

    footerBrand: {
      color: colors.primaryLight,
      fontSize: font.small,
      fontWeight: '800',
      letterSpacing: 2,
      marginTop: 7,
    },

    dialog: {
      borderRadius: 20,
      backgroundColor: colors.surface,
    },

    dialogTitle: {
      fontSize: font.heading,
      fontWeight: '700',
    },

    dialogMessage: {
      color: colors.secondary,
      fontSize: font.normal,
      lineHeight: font.normal * 1.5,
    },

    dialogButtonLabel: {
      fontSize: font.normal,
      fontWeight: '600',
    },
  };
}
