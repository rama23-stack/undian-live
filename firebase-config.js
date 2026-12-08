// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// GANTI DENGAN KODE firebaseConfig MILIK ANDA
const firebaseConfig = {
  apiKey: "AIzaSyBGMTyCWN8drTOaRZJB-Fa6PA6Mi-JNVRU",
  authDomain: "undian-rat-live.firebaseapp.com",
  databaseURL: "https://undian-rat-live-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "undian-rat-live",
  storageBucket: "undian-rat-live.firebasestorage.app",
  messagingSenderId: "167937423196",
  appId: "1:167937423196:web:99c4ea678be98f64c6b399"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
