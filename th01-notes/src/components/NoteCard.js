import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{note.title}</Text>

      <Text style={styles.content} numberOfLines={2}>
        {note.content}
      </Text>

      <Text style={styles.link}>Xem chi tiết →</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#E8F1FF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 6,
  },
  content: {
    fontSize: 16,
    color: '#475569',
  },
  link: {
    color: '#2563EB',
    marginTop: 10,
    fontWeight: '600',
  },
});