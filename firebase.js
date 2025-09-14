// firebase.js

// استيراد مكتبات فايربيز
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

// إعدادات مشروعك من فايربيز
const firebaseConfig = {
  apiKey: "AIzaSyBGxomQ8hYdtU_LZrors1mSUV5CM_Jd3uc",
  authDomain: "my-project-83ce2.firebaseapp.com",
  projectId: "my-project-83ce2",
  storageBucket: "my-project-83ce2.firebasestorage.app",
  messagingSenderId: "492998720241",
  appId: "1:492998720241:web:fc2cdc47d4715129d08750",
  measurementId: "G-0K6W529MPQ"
};

// تهيئة Firebase
const app = initializeApp(firebaseConfig);

// تهيئة الخدمات
export const db = getFirestore(app);   // قاعدة البيانات
export const auth = getAuth(app);      // تسجيل الدخول
