import { getFirestore, doc, setDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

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
// console.log(auth.currentUser?.uid);



// ___________________
document.querySelectorAll('#tabMenuCollapse .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const collapseEl = document.getElementById('tabMenuCollapse');
        const bsCollapse = bootstrap.Collapse.getInstance(collapseEl);
        if (bsCollapse) {
            bsCollapse.hide(); // يقفل القائمة بعد الضغط
        }
    });
});

// Symptoms array
const symptoms = [
    'itching', 'skin_rash', 'nodal_skin_eruptions', 'continuous_sneezing', 'shivering', 'chills',
    'Joint_pain', 'stomach_pain', 'acidity', 'ulcers_on_tongue', 'muscle_wasting', 'vomiting',
    'burning_micturition', 'Spotting_urination', 'fatigue', 'weight_gain', 'anxiety',
    'cold_hands_and_feets', 'mood_swings', 'Weight_loss', 'restlessness', 'lethargy',
    'patches_in_throat', 'irregular_sugar_level', 'cough', 'High_fever', 'sunken_eyes',
    'breathlessness', 'sweating', 'dehydration', 'indigestion', 'headache', 'Yellowish_skin',
    'dark_urine', 'nausea', 'loss_of_appetite', 'pain_behind_the_eyes', 'Back_pain',
    'constipation', 'abdominal_pain', 'diarrhea', 'mild_fever', 'yellow_urine',
    'Yellowing_of_eyes', 'acute_liver_failure', 'fluid_overload', 'swelling_of_stomach',
    'Swelled_lymph_nodes', 'malaise', 'blurred_and_distorted_vision', 'phlegm', 'throat_irritation',
    'Redness_of_eyes', 'sinus_pressure', 'runny_nose', 'congestion', 'chest_pain',
    'weakness_in_limbs', 'Fast_heart_rate', 'pain_during_bowel_movements', 'pain_in_anal_region',
    'bloody_stool', 'Irritation_in_anus', 'neck_pain', 'dizziness', 'cramps', 'bruising', 'obesity',
    'swollen_legs', 'Swollen_blood_vessels', 'pufy_face_and_eyes', 'enlarged_thyroid',
    'brittle_nails', 'Swollen_extremeties', 'excessive_hunger', 'extra_marital_contacts',
    'drying_and_tingling_lips', 'Slurred_speech', 'knee_pain', 'hip_joint_pain', 'muscle_weakness',
    'stiff_neck', 'swelling_joints', 'Movement_stiffness', 'spinning_movements',
    'loss_of_balance', 'unsteadiness', 'Weakness_of_one_body_side', 'loss_of_smell',
    'bladder_discomfort', 'foul_smell_ofurine', 'Continuous_feel_of_urine', 'passage_of_gases',
    'internal_itching', 'toxic_look_(typhos)', 'depression', 'irritability', 'muscle_pain',
    'altered_sensorium', 'red_spots_over_body', 'belly_pain', 'Abnormal_menstruation',
    'dyschromic_patches', 'watering_from_eyes', 'increased_appetite', 'polyuria', 'family_history',
    'mucoid_sputum', 'Rusty_sputum', 'lack_of_concentration', 'visual_disturbances',
    'receiving_blood_transfusion', 'Receiving_unsterile_injections', 'coma', 'stomach_bleeding',
    'distention_of_abdomen', 'History_of_alcohol_consumption', 'fluid_overload',
    'blood_in_sputum', 'prominent_veins_on_calf', 'palpitations', 'painful_walking',
    'pus_filled_pimples', 'blackheads', 'scurrying', 'skin_peeling', 'Silver_like_dusting',
    'small_dents_in_nails', 'inflammatory_nails', 'blister', 'red_sore_around_nose',
    'Yellow_crust_ooze'
];

const symptomList = document.getElementById("symptomList");

// Render checkboxes
symptoms.forEach((symptom, i) => {
    const col = document.createElement("div");
    col.className = "col-sm-12 col-md-6 col-lg-3 symptom-item";

    col.innerHTML = `
                <div class="form-check">
                    <input class="form-check-input symptom-checkbox" type="checkbox" id="symptom${i}" value="${symptom}">
                    <label class="form-check-label symptom-label" for="symptom${i}">${symptom.replace(/_/g, " ")}</label>
                </div>
            `;
    symptomList.appendChild(col);
});

// Max 5 selections
const checkboxes = document.querySelectorAll(".symptom-checkbox");
checkboxes.forEach(cb => {
    cb.addEventListener("change", () => {
        const checked = document.querySelectorAll(".symptom-checkbox:checked");
        if (checked.length > 5) {
            cb.checked = false;
            showModal("You can only select 5 symptoms.");
        }
    });
});

// Modal Function
function showModal(message) {
    document.getElementById("modalMessage").textContent = message;
    new bootstrap.Modal(document.getElementById("alertModal")).show();
}
// let userId;
// Save to Firebase (dummy - replace with real logic)
document.getElementById("saveSymptoms").addEventListener("click", async () => {
    const selected = Array.from(document.querySelectorAll(".symptom-checkbox:checked")).map(cb => cb.value);

    if (selected.length !== 5) {
        showModal("Please select exactly 5 symptoms.");
        return;
    }

    const userId = auth.currentUser?.uid;
    if (!userId) {
        showModal("User not authenticated.");
        return;
    }

    try {
        await setDoc(doc(db, "Symptoms", userId), {
            DateTime: new Date().toUTCString(),
            isReplied: false,
            result: "",
            symptoms1: selected[0],
            symptoms2: selected[1],
            symptoms3: selected[2],
            symptoms4: selected[3],
            symptoms5: selected[4],
            uId: userId
        });
        showModal("Symptoms Added successfully! ✅");
    } catch (error) {
        showModal("Error adding document: ❌ " + error.message);
    }
});
// ___________get result symptoms________________



async function fechDataSymptoms() {
    const querySnapshot = await getDocs(collection(db, "SymptomsResult"));
    const outputDiv = document.getElementById('resultSymptoms');
    outputDiv.innerHTML = "";
    onAuthStateChanged(auth, (user) => {
        if (user) {
            const userId = user.uid;

            // هنا تقدر تستخدم userId وتعمل check
            // loadUserResults(userId);
            querySnapshot.forEach(doc => {

                // console.log(doc.id);
                if (doc.id == userId) {
                    outputDiv.innerHTML += `<h2> ${doc.data()['MSG']} 🩺</h2>`
                }
            });

        } else {
            console.log("No user is signed in.");
            // ممكن تعمله redirect لصفحة login
        }
    });
}
fechDataSymptoms();
// _____________________________________

document.getElementById("saveHeart").addEventListener("click", async (event) => {
    event.preventDefault();
    const userId = auth.currentUser?.uid;
    const data = {
        Age: document.getElementById("age").value,
        Gender: document.getElementById("gender").value,
        angina: document.getElementById("angina").value,
        bloodPressure: document.getElementById("restBP").value,
        bloodSuger: document.getElementById("fastingSugar").value,
        chestPainType: document.getElementById("chestPain").value,
        cholesterol: document.getElementById("cholesterol").value,
        maxHeartRate: document.getElementById("heartRate").value,
        numMajorVessels: document.getElementById("numMajorVessels").value,
        restEcg: document.getElementById("restECG").value,
        result: "",
        stDepression: document.getElementById("stDepression").value,
        stSlope: document.getElementById("stSlope").value,
        thal: document.getElementById("thalassemia").value,
        dateTime: new Date().toUTCString(),
        isReplied: false,
        uId: userId,
    };
    //   console.log(userId);
    var form = document.getElementById("heartForm");
    if (form.checkValidity()) {
        try {
            await setDoc(doc(db, "Heart", userId), data);
            showModal("Data Added successfully! ✅");
        } catch (error) {
            showModal("Error adding document: ❌ " + error.message);
        }
    } else {
        form.reportValidity();
        return;// دي بتعرض الأخطاء تحت الحقول
    }





});

// ___________________________________________________

async function fechDataHeart() {
    const querySnapshot = await getDocs(collection(db, "HeartResult"));
    const outputDiv = document.getElementById('resultsHeart');
    outputDiv.innerHTML = "";
    onAuthStateChanged(auth, (user) => {
        if (user) {
            const userId = user.uid;

            // هنا تقدر تستخدم userId وتعمل check
            // loadUserResults(userId);
            querySnapshot.forEach(doc => {

                // console.log(doc.id);
                if (doc.id == userId) {
                    outputDiv.innerHTML += `<h2> ${doc.data()['MSG']} 💓</h2>`
                }
            });

        } else {
            console.log("No user is signed in.");
            // ممكن تعمله redirect لصفحة login
        }
    });
}
fechDataHeart();
// ____________Info tab_______________________
async function fechDataInfo() {
    const querySnapshot = await getDocs(collection(db, "users"));
    const outputDiv = document.getElementById('Info');
    outputDiv.innerHTML = "";
    onAuthStateChanged(auth, (user) => {
        if (user) {
            const userId = user.uid;

            // هنا تقدر تستخدم userId وتعمل check
            // loadUserResults(userId);
            querySnapshot.forEach(doc => {

                // console.log(doc.id);
                if (doc.id == userId) {
                    var { name, phone, email } = doc.data()
                    // outputDiv.innerHTML += `<p>${name}  : ${phone} : ${email}</p>`
                    outputDiv.innerHTML += `<h2> Name  : ${name} </h2>`
                    outputDiv.innerHTML += `<h2> Phone : ${phone} </h2>`
                    outputDiv.innerHTML += `<h2> Email : ${email} </h2>`
                }
            });

        } else {
            console.log("No user is signed in.");
            // ممكن تعمله redirect لصفحة login
        }
    });
}
fechDataInfo();
// ________________________
const tabLinks = document.querySelectorAll('#tabMenuCollapse .nav-link');
const tabPanes = document.querySelectorAll('.tab-pane');

tabLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // 1. شيل active من كل اللينكات
        tabLinks.forEach(l => l.classList.remove('active'));

        // 2. ضيف active للي اتداس عليه
        link.classList.add('active');

        // 3. شيل show وactive من كل التابات
        tabPanes.forEach(pane => pane.classList.remove('show', 'active'));

        // 4. هات الـ href (زي #symptomsTab)
        const targetId = link.getAttribute('href');
        const targetPane = document.querySelector(targetId);

        // 5. فعل التابة اللي اتداس عليها
        targetPane.classList.add('show', 'active');

        // 6. اقفل الـ collapse (لو انت في sm)
        const collapseEl = document.getElementById('tabMenuCollapse');
        const bsCollapse = bootstrap.Collapse.getInstance(collapseEl);
        if (bsCollapse) bsCollapse.hide();
    });
});



