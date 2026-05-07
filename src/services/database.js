import AsyncStorage from '@react-native-async-storage/async-storage';

export async function initDatabase() {
  console.log('Database initialized');
}

export async function saveMyToken(officeId, officeName, myToken, pingAt) {
  const data = { officeId, officeName, myToken, pingAt, created_at: new Date().toISOString() };
  await AsyncStorage.setItem(`token_${officeId}`, JSON.stringify(data));
}

export async function getMyToken(officeId) {
  const data = await AsyncStorage.getItem(`token_${officeId}`);
  return data ? JSON.parse(data) : null;
}

export async function saveHistory(officeName, tokenNumber) {
  const existing = await AsyncStorage.getItem('history');
  const history = existing ? JSON.parse(existing) : [];
  history.unshift({
    id: Date.now(),
    office_name: officeName,
    token_number: tokenNumber,
    visited_at: new Date().toISOString(),
  });
  const trimmed = history.slice(0, 20);
  await AsyncStorage.setItem('history', JSON.stringify(trimmed));
}

export async function getHistory() {
  const data = await AsyncStorage.getItem('history');
  return data ? JSON.parse(data) : [];
}

export async function saveSetting(key, value) {
  await AsyncStorage.setItem(`setting_${key}`, value);
}

export async function getSetting(key) {
  return await AsyncStorage.getItem(`setting_${key}`);
}