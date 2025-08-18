// //<script type="module">
// // Import the functions you need from the SDKs you need
// import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//     apiKey: "AIzaSyBUbc6FCpmASEXOVZNsCd4tsdHnM6yjadQ",
//     authDomain: "socialapp-f38d8.firebaseapp.com",
//     databaseURL: "https://socialapp-f38d8-default-rtdb.firebaseio.com",
//     projectId: "socialapp-f38d8",
//     storageBucket: "socialapp-f38d8.appspot.com",
//     messagingSenderId: "912577305775",
//     appId: "1:912577305775:web:cac56e6d4f81dbdc16085a",
//     measurementId: "G-245KL2GSPQ"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);
// // </script>

async function fechData() {
    const querySnapshot = await getDocs(collection(db, "users"));
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = "";
   
    querySnapshot.forEach(doc => {
       
        console.log(doc.data());
        var{name,phone,email}=doc.data()
        outputDiv.innerHTML += `<p>${name}  : ${phone} : ${email}</p>`
    });
    console.log("\"");

}
fechData();




