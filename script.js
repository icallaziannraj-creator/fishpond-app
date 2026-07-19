// ==========================
// LIVE CLOCK
// ==========================

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString();

    const date = now.toDateString();

    document.getElementById("time").innerHTML = time;

    document.getElementById("date").innerHTML = date;

}

setInterval(updateClock,1000);

updateClock();


// ==========================
// PUMP SWITCH
// ==========================

const pumpSwitch = document.getElementById("pumpSwitch");

const pumpStatus = document.getElementById("pumpStatus");

pumpSwitch.addEventListener("change",()=>{

    if(pumpSwitch.checked){

        pumpStatus.innerHTML="ON";

        pumpStatus.style.color="#00E676";

        addNotification("🚰 Water Pump Turned ON");

    }

    else{

        pumpStatus.innerHTML="OFF";

        pumpStatus.style.color="#ff5d5d";

        addNotification("🚰 Water Pump Turned OFF");

    }

});


// ==========================
// FEED BUTTON
// ==========================
feedBtn.addEventListener("click", async ()=>{

    feedBtn.disabled = true;

    feedBtn.innerHTML = "✔ Feeding...";

    addNotification("🐟 Feeding Started");

    try{

        await fetch(ESP_IP + "/feed");

        addNotification("✅ Feed Command Sent");

    }

    catch(error){

        addNotification("❌ ESP8266 Offline");

    }

    setTimeout(()=>{

        feedBtn.disabled = false;

        feedBtn.innerHTML = '<i class="fa-solid fa-fish"></i> Feed Now';

    },3000);

});


// ==========================
// NOTIFICATIONS
// ==========================

function addNotification(message){

    const list=document.getElementById("notificationList");

    const item=document.createElement("li");

    item.innerHTML=message;

    list.prepend(item);

    if(list.children.length>6){

        list.removeChild(list.lastChild);

    }

}
// ==========================
// SENSOR VALUES
// ==========================

const temp = document.getElementById("temp");
const water = document.getElementById("water");
const ph = document.getElementById("ph");
const turbidity = document.getElementById("turbidity");
const oxygen = document.getElementById("oxygen");
const fishCount = document.getElementById("fishCount");
const qualityBar = document.getElementById("qualityBar");
const qualityText = document.getElementById("qualityText");
const ESP_IP = "http://192.168.1.3";

async function updateSensors(){

    try{

        const response = await fetch(ESP_IP + "/data");

        const data = await response.json();

        temp.innerHTML = data.temperature + " °C";

        ph.innerHTML = data.ph.toFixed(2);

        turbidity.innerHTML = data.turbidity;

    }

    catch(error){

        console.log(error);

    }

}

setInterval(updateSensors,1000);

updateSensors();


// ==========================
// CHART
// ==========================

const ctx = document.getElementById("chart");

const chart = new Chart(ctx,{

type:"line",

data:{

labels:["1","2","3","4","5","6","7"],

datasets:[{

label:"Temperature",

data:[27,27.3,27.5,27.2,28,27.8,28.2],

borderColor:"#00BFFF",

backgroundColor:"rgba(0,191,255,.2)",

fill:true,

tension:.4

}]

},

options:{

responsive:true,

plugins:{

legend:{

labels:{

color:"white"

}

}

},

scales:{

x:{

ticks:{

color:"white"

}

},

y:{

ticks:{

color:"white"

}

}

}

}

});


// ==========================
// UPDATE CHART
// ==========================

setInterval(()=>{

chart.data.datasets[0].data.shift();

chart.data.datasets[0].data.push(

random(26.5,29.5).toFixed(1)

);

chart.update();

},3000);


// ==========================
// WIFI STATUS
// ==========================

const wifiStatus=document.getElementById("wifiStatus");

setInterval(()=>{

wifiStatus.innerHTML="ONLINE";

},1000);


// ==========================
// STARTUP MESSAGE
// ==========================

window.onload=()=>{

addNotification("✅ Dashboard Loaded");

addNotification("📶 ESP8266 Connected");

addNotification("🌊 Monitoring Started");

}