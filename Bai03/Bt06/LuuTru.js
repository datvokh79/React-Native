import AsyncStorage from
  '@react-native-async-storage/async-storage';

const NOTES_KEY = '@MoodNote:notes';
const DRAFT_KEY = '@MoodNote:draft';

export const loadNotes = async () => {
  const data = await AsyncStorage.getItem(NOTES_KEY);
  return data === null ? null : JSON.parse(data);
};

export const saveNotes = async (notes) => {
  await AsyncStorage.setItem(
    NOTES_KEY,
    JSON.stringify(notes)
  );
};

export const loadDraft = async () => {
  const data = await AsyncStorage.getItem(DRAFT_KEY);
  return data ? JSON.parse(data) : null;
};

export const saveDraft = async (draft) => {
  await AsyncStorage.setItem(
    DRAFT_KEY,
    JSON.stringify(draft)
  );
};

export const clearDraft = async () => {
  await AsyncStorage.removeItem(DRAFT_KEY);
};