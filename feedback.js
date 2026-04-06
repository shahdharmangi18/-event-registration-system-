import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getFirestore, addDoc, collection } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyCQ8ibziyyGqspCs2mfKyr0kj7Acn40w1o",
authDomain: "event-registration-app-60793.firebaseapp.com",
projectId: "event-registration-app-60793",
storageBucket: "event-registration-app-60793.firebasestorage.app",
messagingSenderId: "342116539402",
appId: "1:342116539402:web:36aa338021754ee0dcd3f3"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.getElementById("feedbackForm").addEventListener("submit", async function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let event = document.getElementById("event").value;
let rating = document.getElementById("rating").value;
let comment = document.getElementById("comment").value;

await addDoc(collection(db,"feedback"),{
name:name,
event:event,
rating:rating,
comment:comment,
timestamp:new Date()
});

document.getElementById("message").innerText="Feedback submitted!";
document.getElementById("feedbackForm").reset();

});