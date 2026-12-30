import React, { useState } from 'react';
import { SafeAreaView, StatusBar, Platform, View } from 'react-native';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

export default function App() {
  const [notes, setNotes] = useState([
    {
      id: '1',
      title: 'Lịch học',
      content: 'Học React Native vào thứ hai.',
    },
    {
      id: '2',
      title: 'Bài tập',
      content: 'Hoàn thành bài thực hành TH01.',
    },
  ]);

  const [screen, setScreen] = useState('list');
  const [selectedId, setSelectedId] = useState(null);

  const selectedNote =
    notes.find((note) => note.id === selectedId) ?? null;

  // Mở màn hình chi tiết
  function openDetail(note) {
  console.log('Ghi chú được chọn:', note);
  setSelectedId(note.id);
  setScreen('detail');
}

  // Mở biểu mẫu thêm mới
  function openAdd() {
    setSelectedId(null);
    setScreen('form');
  }

  // Mở biểu mẫu chỉnh sửa
  function openEdit() {
    setScreen('form');
  }

  // Quay về danh sách
  function goToList() {
    setSelectedId(null);
    setScreen('list');
  }

  // Lưu ghi chú mới hoặc cập nhật ghi chú
  function saveNote(data) {
    if (selectedId !== null) {
      setNotes((previous) =>
        previous.map((note) =>
          note.id === selectedId
            ? { ...note, ...data }
            : note
        )
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: data.title,
        content: data.content,
      };

      setNotes((previous) => [newNote, ...previous]);
    }

    goToList();
  }

  // Quay lại từ biểu mẫu
  function backFromForm() {
    if (selectedId !== null) {
      setScreen('detail');
    } else {
      goToList();
    }
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingTop:
          Platform.OS === 'android'
            ? StatusBar.currentHeight ?? 0
            : 0,
      }}
    >
      <StatusBar barStyle="dark-content" />

      <SafeAreaView style={{ flex: 1 }}>
        {screen === 'list' && (
          <NotesListScreen
            notes={notes}
            onSelect={openDetail}
            onAdd={openAdd}
          />
        )}

        {screen === 'detail' && selectedNote && (
          <NoteDetailScreen
            note={selectedNote}
            onBack={goToList}
            onEdit={openEdit}
          />
        )}

        {screen === 'form' && (
          <NoteFormScreen
            note={selectedNote}
            onSave={saveNote}
            onBack={backFromForm}
          />
        )}
      </SafeAreaView>
    </View>
  );
}