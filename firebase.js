// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBPr3Z-2rMQVxoZjqhsd38b6m2HeeAyg0c",
  authDomain: "gramora-uz.firebaseapp.com",
  projectId: "gramora-uz",
  storageBucket: "gramora-uz.firebasestorage.app",
  messagingSenderId: "81036847613",
  appId: "1:81036847613:web:43a4bb936332a2249bd194",
  measurementId: "G-LG196E5K8C"
};(async () => {
  const { initializeApp } = await import(
    "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"
  );

  const { getFirestore } = await import(
    "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"
  );const { getAuth, signInAnonymously } = await import(
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"
);

const app = initializeApp(firebaseConfig);
 window.db = getFirestore(app);
window.auth = getAuth(app);
  window.signInAnonymously = signInAnonymously;
  signInAnonymously(window.auth)
  .then(() => console.log("Foydalanuvchi kirdi"))
  .catch((error) => console.error(error));
 

  console.log("Gramora Uz Firebase ulandi!");
  window.dispatchEvent(new Event("firebase-ready"));
})();
