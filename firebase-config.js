// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCKHCuc4UpsCgn_r7H69GGBrWcdgLcYVUM",
  authDomain: "athelpax.firebaseapp.com",
  projectId: "athelpax",
  storageBucket: "athelpax.firebasestorage.app",
  messagingSenderId: "257245336201",
  appId: "1:257245336201:web:7e19011dbfd09fc72b6c58",
  measurementId: "G-ERHWR0ZSPZ"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();
