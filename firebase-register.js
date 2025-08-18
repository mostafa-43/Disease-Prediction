import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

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
const db = getFirestore(app);
const auth = getAuth(app);

// _________Show modal message__________________
function showModal(message) {
    const msg = document.getElementById("customAlertMessage");
    msg.textContent = message;

    const modal = new bootstrap.Modal(document.getElementById("customAlert"));
    modal.show();
}
// ____________btn_Register_____________________

document.getElementById("registerBtn").addEventListener("click", async () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const username = document.getElementById("username").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!email || !password || !username || !phone) {
        showModal("Please fill all fields.❗❗❗");
        return;
    }

const rgxEmail = /^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/
const rgxPass = /^[a-zA-Z0-9]{6,10}$/
const rgxPhone = /^01(0|1|2|5)[0-9]{8}$/
const rgxName = /^[A-Za-z]{3,}( [A-Za-z]{3,})+$/

    if (!rgxEmail.test(email) || !rgxPass.test(password) || !rgxPhone.test(phone) || !rgxName.test(username)) {
        showModal("Please fill all fieldswith correct data.❗❗❗.");
        // console.log(rgxEmail.test(email) +"  "+ rgxPass.test(password)+"  "+rgxPhone.test(phone)+"  "+rgxName.test(username));
        
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const userId = userCredential.user.uid;

        // Save extra data in Firestore
        await setDoc(doc(db, "users", userId), {
            email: email,
            name: username,
            phone: phone,
            uId: userId,
        });

        showModal("Registered successfully! ✅");
        setTimeout(() => {
            window.location.href = "main.html";
        }, 2000); 

    } catch (error) {
        console.log(error);
        
        showModal("Registration failed:  ❌" + error.message);
    }
});

// Export for other scripts to use
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

export { db, auth, createUserWithEmailAndPassword, doc, setDoc };
