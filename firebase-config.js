import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD7RaSQtvv5Iw8GwsM-6r28h9I7fNoTupc",
  authDomain: "new-update-46edb.firebaseapp.com",
  databaseURL: "https://new-update-46edb-default-rtdb.firebaseio.com",
  projectId: "new-update-46edb",
  storageBucket: "new-update-46edb.firebasestorage.app",
  messagingSenderId: "590008411703",
  appId: "1:590008411703:web:5dde5e9b038223a61c81b2",
  measurementId: "G-3X69BPETVR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };