import React from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';

import NoteCard from '../components/NoteCard';

export default function NotesListScreen({
  notes,
  onSelect,
  onAdd,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Ứng dụng ghi chú</Text>

      <Text style={styles.subtitle}>
        Tổng số ghi chú · {notes.length}
      </Text>

      <Pressable style={styles.button} onPress={onAdd}>
        <Text style={styles.buttonText}>+ Thêm ghi chú</Text>
      </Pressable>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => onSelect(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Chưa có ghi chú nào.</Text>
        }
        contentContainerStyle={{ paddingVertical: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 20,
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
  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 20,
  },
});