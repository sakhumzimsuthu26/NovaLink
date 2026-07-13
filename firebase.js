import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDtvX-zwJvotDrgrspG8ZjctKKLTRm_SuA",
  authDomain: "novalink-33c53.firebaseapp.com",
  projectId: "novalink-33c53",
  storageBucket: "novalink-33c53.firebasestorage.app",
  messagingSenderId: "48747095595",
  appId: "1:48747095595:web:00b15db2c620f903edec6e"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };