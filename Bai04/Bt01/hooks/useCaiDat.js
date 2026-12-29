
import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { macDinh, STORAGE_KEY } from '../utils/macDinh';

export default function useCaiDat() {
  const [settings, setSettings] = useState(macDinh);
  const [savedSettings, setSavedSettings] = useState(macDinh);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadSettings = async () => {
      try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);

        if (data) {
          const parsed = JSON.parse(data);

          const restored = {
            ...macDinh,
            ...parsed,
          };

          if (!['vi', 'en'].includes(restored.language)) {
            restored.language = macDinh.language;
          }

          if (!['dark', 'light'].includes(restored.theme)) {
            restored.theme = macDinh.theme;
          }

          if (!['small', 'medium', 'large'].includes(restored.fontSize)) {
            restored.fontSize = macDinh.fontSize;
          }

          if (typeof restored.fullName !== 'string') {
            restored.fullName = macDinh.fullName;
          }

          if (typeof restored.email !== 'string') {
            restored.email = macDinh.email;
          }

          if (typeof restored.notifications !== 'boolean') {
            restored.notifications = macDinh.notifications;
          }

          if (mounted) {
            setSettings(restored);
            setSavedSettings(restored);
          }
        }
      } catch (error) {
        console.log('Lỗi đọc dữ liệu:', error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadSettings();

    return () => {
      mounted = false;
    };
  }, []);

  const updateSetting = useCallback((key, value) => {
    setSettings(current => ({
      ...current,
      [key]: value,
    }));
  }, []);

  const isDirty =
    JSON.stringify(settings) !== JSON.stringify(savedSettings);

  const saveSettings = useCallback(async () => {
    if (loading || saving) return false;

    setSaving(true);

    try {
      const data = JSON.stringify(settings);

      await AsyncStorage.setItem(STORAGE_KEY, data);
      setSavedSettings(settings);

      return true;
    } catch (error) {
      console.log('Lỗi lưu dữ liệu:', error);
      return false;
    } finally {
      setSaving(false);
    }
  }, [settings, loading, saving]);

  const resetSettings = useCallback(async () => {
    if (loading || saving) return false;

    setSaving(true);

    try {
      await AsyncStorage.removeItem(STORAGE_KEY);

      setSettings(macDinh);
      setSavedSettings(macDinh);

      return true;
    } catch (error) {
      console.log('Lỗi khôi phục dữ liệu:', error);
      return false;
    } finally {
      setSaving(false);
    }
  }, [loading, saving]);

  return {
    settings,
    updateSetting,
    saveSettings,
    resetSettings,
    loading,
    saving,
    isDirty,
  };
}
