import React, { useState } from 'react';
import {
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';

export default function NoteFormScreen({
  note,
  onSave,
  onBack,
}) {
  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');

  function handleSave() {
    if (!title.trim() || !content.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập đầy đủ tiêu đề và nội dung.'
      );
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim(),
    });
  }

  return (
    <ScrollView
      style={styles.container}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ paddingBottom: 30 }}
    >
      <Pressable onPress={onBack}>
        <Text style={styles.back}>← Quay lại</Text>
      </Pressable>

      <Text style={styles.heading}>
        {note ? 'Sửa ghi chú' : 'Thêm ghi chú'}
      </Text>

      <Text style={styles.label}>Tiêu đề</Text>

      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Nhập tiêu đề"
      />

      <Text style={styles.label}>Nội dung</Text>

      <TextInput
        style={[styles.input, styles.multiline]}
        value={content}
        onChangeText={setContent}
        placeholder="Nhập nội dung ghi chú"
        multiline
      />

      <Pressable style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Lưu ghi chú</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  back: {
    color: '#2563EB',
    fontSize: 18,
    marginBottom: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#334155',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 18,
    backgroundColor: '#F8FAFC',
  },
  multiline: {
    height: 140,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
});