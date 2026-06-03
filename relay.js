import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
 getDatabase,
 ref,
 set,
 onValue
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


const firebaseConfig = {

  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"

};


const app =
initializeApp(firebaseConfig);

const db =
getDatabase(app);



window.relayOn = function () {

  set(
    ref(db, "relay/state"),
    1
  );

};


window.relayOff = function () {

  set(
    ref(db, "relay/state"),
    0
  );

};


onValue(
  ref(db, "relay/state"),

  (snapshot) => {

    const state =
    snapshot.val();

    if(state == 1)
    {
      document.getElementById(
      "status"
      ).innerHTML =
      "Relay Status : ON";
    }
    else
    {
      document.getElementById(
      "status"
      ).innerHTML =
      "Relay Status : OFF";
    }

  }

);