// 导入Firebase SDK
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, get, onValue, push, remove } from 'firebase/database';

// Firebase配置信息 - 请替换为您自己的配置
const firebaseConfig = {
  apiKey: "AIzaSyAS3iMwgW-bK5jQjsIm9sd542Y29zv0zmI",
  authDomain: "baby-time-app.firebaseapp.com",
  databaseURL: "https://baby-time-app-default-rtdb.firebaseio.com",
  projectId: "baby-time-app",
  storageBucket: "baby-time-app.firebasestorage.app",
  messagingSenderId: "86954548926",
  appId: "1:86954548926:web:1bf95b00fa88b33ba388ef",
  measurementId: "G-PFD54X8EQR"
};

// 初始化Firebase应用
const app = initializeApp(firebaseConfig);

// 获取Realtime Database实例
const db = getDatabase(app);

// 导出Realtime Database实例和相关方法
export {
  db,
  ref,
  set,
  get,
  onValue,
  push,
  remove
};

export default app;
