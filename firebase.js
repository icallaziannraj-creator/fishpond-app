import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getDatabase,
ref,
onValue,
set
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {

apiKey: "AIzaSyDZ1IM8TdBPiBo8Yw_mHbW455MndOSBbD4",

authDomain: "fishpond-monitoring-syst-2702d.firebaseapp.com",

databaseURL:
"https://fishpond-monitoring-syst-2702d-default-rtdb.asia-southeast1.firebasedatabase.app",

projectId: "fishpond-monitoring-syst-2702d",

storageBucket:
"fishpond-monitoring-syst-2702d.firebasestorage.app",

messagingSenderId: "458571103392",

appId: "1:458571103392:web:974489288eaf287fd09dc5"

};

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

// Read live sensor values

onValue(ref(db,"sensor"),(snapshot)=>{

const data=snapshot.val();

if(!data) return;

document.getElementById("temp").innerHTML =
data.temperature+" °C";

document.getElementById("ph").innerHTML =
data.ph;

document.getElementById("turbidity").innerHTML =
data.turbidity;

});

// Feed button

document.getElementById("feedBtn").onclick=function(){

set(ref(db,"command"),{

feed:true

});

};