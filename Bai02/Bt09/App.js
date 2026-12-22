
import React, { useState } from 'react';

import { StatusBar } from 'react-native';

import DeckScreen from './screens/DeckScreen';
import StudyScreen from './screens/StudyScreen';
import ResultScreen from './screens/ResultScreen';

export default function App() {
  // Quản lý màn hình hiện tại
  const [screen, setScreen] = useState('decks');

  // Bộ từ đang được chọn
  const [selectedDeck, setSelectedDeck] = useState(null);

  // Kết quả học tập
  const [result, setResult] = useState(null);

  // Lưu tiến độ của từng bộ từ
  const [records, setRecords] = useState({
    magic: {
      remembered: 0,
    },
    food: {
      remembered: 0,
    },
    ocean: {
      remembered: 0,
    },
  });

  // Mở bộ từ được chọn
  const openDeck = (deck) => {
    setSelectedDeck(deck);
    setResult(null);
    setScreen('study');
  };

  // Hoàn thành một lượt học
  const finishStudy = (data) => {
    setResult(data);

    setRecords((previous) => ({
      ...previous,
      [selectedDeck.id]: {
        remembered: data.remembered,
      },
    }));

    setScreen('result');
  };

  // Học lại bộ từ hiện tại
  const retryStudy = () => {
    setResult(null);
    setScreen('study');
  };

  // Quay về màn hình bộ sưu tập
  const goHome = () => {
    setScreen('decks');
    setSelectedDeck(null);
    setResult(null);
  };

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8F6FF"
      />

      {/* Màn hình bộ sưu tập */}
      {screen === 'decks' && (
        <DeckScreen
          onSelect={openDeck}
          records={records}
        />
      )}

      {/* Màn hình học từ vựng */}
      {screen === 'study' && selectedDeck && (
        <StudyScreen
          key={selectedDeck.id}
          deck={selectedDeck}
          onBack={goHome}
          onComplete={finishStudy}
        />
      )}

      {/* Màn hình kết quả */}
      {screen === 'result' && selectedDeck && result && (
        <ResultScreen
          deck={selectedDeck}
          result={result}
          onRetry={retryStudy}
          onHome={goHome}
        />
      )}
    </>
  );
}
