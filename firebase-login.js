import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBUbc6FCpmASEXOVZNsCd4tsdHnM6yjadQ",
    authDomain: "socialapp-f38d8.firebaseapp.com",
    databaseURL: "https://socialapp-f38d8-default-rtdb.firebaseio.com",
    projectId: "socialapp-f38d8",
    storageBucket: "socialapp-f38d8.appspot.com",
    messagingSenderId: "912577305775",
    appId: "1:912577305775:web:cac56e6d4f81dbdc16085a",
    measurementId: "G-245KL2GSPQ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// _________Show modal message__________________
function showModal(message) {
  const msg = document.getElementById("customAlertMessage");
  msg.textContent = message;

  const modal = new bootstrap.Modal(document.getElementById("customAlert"));
  modal.show();
}

//  _______btn_login____________
document.getElementById("loginBtn").addEventListener("click", login);

function login() {
  const email = document.getElementById("emailInput").value;
  const password = document.getElementById("passwordInput").value;
 
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
    showModal("Login successful! ✅", "success");
    setTimeout(() => {
      window.location.href = "main.html";
    }, 2000);
    })
    .catch((error) => {

showModal("Register failed: go to register  ❌" , "danger");    });
}



















