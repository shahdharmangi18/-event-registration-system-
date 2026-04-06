// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getFirestore, addDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCQ8ibziyyGqspCs2mfKyr0kj7Acn40w1o",
    authDomain: "event-registration-app-60793.firebaseapp.com",
    projectId: "event-registration-app-60793",
    storageBucket: "event-registration-app-60793.firebasestorage.app",
    messagingSenderId: "342116539402",
    appId: "1:342116539402:web:36aa338021754ee0dcd3f3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);



/* ---------------- REGISTRATION COUNTER ---------------- */

async function loadCount() {
    const querySnapshot = await getDocs(collection(db, "registrations"));
    document.getElementById("count").innerText = querySnapshot.size;
}

loadCount();



/* ---------------- EVENT REGISTRATION ---------------- */

document.getElementById("form").addEventListener("submit", async function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let event = document.getElementById("event").value;

    try {

        await addDoc(collection(db, "registrations"), {
            name: name,
            email: email,
            phone: phone,
            event: event,
            timestamp: new Date()
        });

        document.getElementById("message").innerText = "✅ Registration Successful!";
        document.getElementById("form").reset();

        loadCount();

    } catch (error) {
        console.error(error);
        document.getElementById("message").innerText = "❌ Registration failed.";
    }
});



/* ---------------- FEEDBACK FORM ---------------- */

document.getElementById("feedbackForm").addEventListener("submit", async function(e){
    e.preventDefault();

    let name = document.getElementById("feedbackName").value;
    let event = document.getElementById("feedbackEvent").value;
    let rating = document.getElementById("rating").value;
    let comments = document.getElementById("comments").value;

    try {

        await addDoc(collection(db, "feedback"), {
            name: name,
            event: event,
            rating: rating,
            comments: comments,
            timestamp: new Date()
        });

        alert("✅ Feedback Submitted!");
        document.getElementById("feedbackForm").reset();

    } catch(error){
        console.error(error);
        alert("❌ Feedback submission failed");
    }

});

