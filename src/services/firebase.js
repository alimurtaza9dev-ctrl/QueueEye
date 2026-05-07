import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, onValue, off } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCfXaCZhz7CG9B-tsttjRbTrJ4jd7jVi8M",
  authDomain: "queueeye-6f2dc.firebaseapp.com",
  projectId: "queueeye-6f2dc",
  storageBucket: "queueeye-6f2dc.firebasestorage.app",
  messagingSenderId: "532567334325",
  appId: "1:532567334325:web:e966d81b01d2c90bb50dfc",
  measurementId: "G-QCB71F04GG",
  databaseURL: "https://queueeye-6f2dc-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export function pushTokenToFirebase(officeId, tokenNumber, crowdSize) {
  console.log('PUSHING to Firebase:', officeId, tokenNumber, crowdSize);
  const dbRef = ref(database, `/offices/${officeId}`);
  set(dbRef, {
    currentToken: tokenNumber,
    crowdSize: crowdSize,
    updatedAt: Date.now(),
    streamerActive: true,
  }).then(() => {
    console.log('FIREBASE WRITE SUCCESS:', officeId);
  }).catch((err) => {
    console.log('FIREBASE WRITE ERROR:', err.message);
  });
}

export function watchLiveToken(officeId, callback) {
  console.log('WATCHING Firebase path:', `/offices/${officeId}`);
  const dbRef = ref(database, `/offices/${officeId}`);
  onValue(dbRef, (snapshot) => {
    const data = snapshot.val();
    console.log('FIREBASE READ:', officeId, JSON.stringify(data));
    callback(data);
  }, (error) => {
    console.log('FIREBASE READ ERROR:', error.message);
  });
  return () => off(dbRef);
}

export function stopStreaming(officeId) {
  console.log('STOPPING stream for:', officeId);
  const dbRef = ref(database, `/offices/${officeId}/streamerActive`);
  set(dbRef, false);
}

export const OFFICES = [
  { id: 'nadra_lahore',    name: 'NADRA Lahore',          location: 'Lahore' },
  { id: 'nadra_karachi',   name: 'NADRA Karachi',          location: 'Karachi' },
  { id: 'passport_lahore', name: 'Passport Office Lahore', location: 'Lahore' },
  { id: 'excise_lahore',   name: 'Excise Office Lahore',   location: 'Lahore' },
];