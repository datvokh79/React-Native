import React from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function NoteDetailScreen({
  note,
  onBack,
  onEdit,
}) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 24 }}
    >
      <Pressable onPress={onBack}>
        <Text style={styles.back}>← Quay lại</Text>
      </Pressable>

      <Text style={styles.heading}>Chi tiết ghi chú</Text>

      <View style={styles.card}>
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.content}>{note.content}</Text>
      </View>

      <Pressable style={styles.button} onPress={onEdit}>
        <Text style={styles.buttonText}>Sửa ghi chú</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  back: {
    color: '#2563EB',
    fontSize: 18,
    marginBottom: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#F1F5F9',
    padding: 18,
    borderRadius: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1E293B',
  },
  content: {
    fontSize: 17,
    lineHeight: 25,
    color: '#334155',
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});