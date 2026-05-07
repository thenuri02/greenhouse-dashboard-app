import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAmCQUxdxE2fk6PVKjD59Km3GKmxc8CYBE",
  authDomain: "greenhouse-78.firebaseapp.com",
  databaseURL: "https://greenhouse-78-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "greenhouse-78",
  storageBucket: "greenhouse-78.firebasestorage.app",
  messagingSenderId: "1017429839702",
  appId: "1:1017429839702:web:8b94313168958b007dd0f7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export database
export const database = getDatabase(app);