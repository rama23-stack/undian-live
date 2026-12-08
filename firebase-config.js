// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// GANTI DENGAN KODE firebaseConfig MILIK ANDA
const firebaseConfig = {
  apiKey: "PASTE_API_KEY_ANDA_DI_SINI",
  authDomain: "PASTE_AUTH_DOMAIN_ANDA_DI_SINI",
  projectId: "PASTE_PROJECT_ID_ANDA_DI_SINI",
  storageBucket: "PASTE_STORAGE_BUCKET_ANDA_DI_SINI",
  messagingSenderId: "PASTE_MESSAGING_SENDER_ID_ANDA_DI_SINI",
  appId: "PASTE_APP_ID_ANDA_DI_SINI"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
