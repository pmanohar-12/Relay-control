import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyD21W6dhvB8u4nBpRsNp90jjN6jH1Vsx3M",
  authDomain: "relay-control-26da0.firebaseapp.com",
  projectId: "relay-control-26da0",
  storageBucket: "relay-control-26da0.firebasestorage.app",
  messagingSenderId: "661482636254",
  appId: "1:661482636254:web:e870a4cc9ac88accc1934f"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);


window.login = function () {

  const email =
  document.getElementById("email").value;

  const password =
  document.getElementById("password").value;

  signInWithEmailAndPassword(
    auth,
    email,
    password
  )

  .then(() => {

      alert("Login Successful");

      window.location.href =
      "relay.html";

  })

  .catch((error) => {

      alert(error.message);

  });

}