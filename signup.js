import auth from "../firebase/auth.js";

import {
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async (event) => {

  event.preventDefault();

  const email = document.getElementById("email").value.trim();

  const password = document.getElementById("password").value;

  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {

    alert("Passwords do not match.");

    return;

  }

  try {

    await createUserWithEmailAndPassword(auth, email, password);

    alert("Account created successfully!");

    window.location.href = "login.html";

  } catch (error) {

    alert(error.message);

  }

});