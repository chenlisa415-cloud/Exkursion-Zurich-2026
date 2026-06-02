// Passwörter
var passwords = {
  "Team A": "1234",
  "Team B": "1234",
  "Team C": "1234",
  "Team D": "1234",
  "Team E": "1234"
};

// Login
function login() {
  let team = document.getElementById("team").value;
  let pass = document.getElementById("password").value;

  if (passwords[team] === pass) {

    document.getElementById("login").style.display = "none";

   showContent('jugendherberge');

    setTimeout(() => {
      initMap();
    }, 100);

  } else {
    document.getElementById("loginError").innerText = "Falsches Passwort";
  }
}

// Logout
function logout() {
  localStorage.clear();
  location.reload();
}

// Header scroll
function scrollToHeroTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


// Burger Menü
function toggleMenu() {
  console.log("Klick funktioniert!");
  const menu = document.getElementById("menu");
  menu.classList.toggle("open");
}

// Inhalt anzeigen
function showContent(id) {

  document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
  document.getElementById(id).style.display = 'block';

  toggleMenu();

  //  Wenn Postenlauf geöffnet wird → Karte starten
  if (id === 'postenlauf') {
    setTimeout(() => {
      initMap();
    }, 100);
  }
}

// Postenlauf
var map;
var current;
var tries = 0;

var posten = [
  { name: "Posten 1", lat: 47.3769, lng: 8.5417, question: "Hauptstadt Schweiz?", answer: "bern" },
  { name: "Posten 2", lat: 47.5, lng: 8.7, question: "Wie viele Kantone?", answer: "26" }
];

// Init Map
function initMap() {

  if (map) {
    map.remove();
  }

  map = L.map("map", {
    zoomControl: false
  }).setView([47.3, 8.3], 8);


  //  Basemap
  var basemap = L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    { attribution: "© OpenStreetMap" }
  );

  //  Satellit / Luftbild
  var satellite = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Tiles © Esri" }
  );

  basemap.addTo(map);

  // Layer Umschalter
  var baseMaps = {
    "🗺️ Karte": basemap,
    "🛰️ Satellit": satellite
  };

  L.control.layers(baseMaps).addTo(map);


  //  Suche
  const geocoder = L.Control.geocoder({
    defaultMarkGeocode: false,
    collapsed: false,
    placeholder: "Ort suchen..."
  })
  .on('markgeocode', function (e) {
    const center = e.geocode.center;
    map.setView(center, 14);
  })
  .addTo(map);

  geocoder.setPosition("topleft");


  //  Zoom
  L.control.zoom({
    position: "topleft"
  }).addTo(map);


  //  Marker
  posten.forEach(p => {

    let marker = L.marker([p.lat, p.lng]).addTo(map);

    marker.on("click", function () {

      current = p;
      tries = 0;

      document.getElementById("taskTitle").innerText = p.name;
      document.getElementById("taskText").innerText = p.question;

      document.getElementById("answer").value = "";
      document.getElementById("result").innerText = "";
      document.getElementById("answer").className = "";

    });

  });


  // Karte neu berechnen
  setTimeout(() => {
    map.invalidateSize();
  }, 300);


  // Suchfeld aktivieren
  setTimeout(() => {
    const input = document.querySelector(".leaflet-control-geocoder input");
    if (input) input.focus();
  }, 500);

}


  //  Marker
  posten.forEach(p => {

    let marker = L.marker([p.lat, p.lng]).addTo(map);

    marker.on("click", function () {

      current = p;
      tries = 0;

      document.getElementById("taskTitle").innerText = p.name;
      document.getElementById("taskText").innerText = p.question;

      document.getElementById("answer").value = "";
      document.getElementById("result").innerText = "";
      document.getElementById("answer").className = "";

    });

  });


  // Karte neu berechnen
  setTimeout(() => {
    map.invalidateSize();
  }, 300);


  // Suchfeld aktivieren
  setTimeout(() => {
    const input = document.querySelector(".leaflet-control-geocoder input");
    if (input) input.focus();
  }, 500);



// Quiz Antwort prüfen
function checkAnswer() {
  if (!current) return;
  let val = document.getElementById("answer").value.toLowerCase();
  let result = document.getElementById("result");
  if (val === current.answer) {
    document.getElementById("answer").className = "correct";
    result.innerText = "Richtig!";
  } else {
    tries++;
    if (tries >= 3) {
      document.getElementById("answer").className = "false";
      result.innerText = "Falsch! Richtige Antwort: " + current.answer;
    } else {
      result.innerText = "Falsch, Versuch " + tries;
    }
  }
}



//Jugendherberge 
var mapJugend;

function initJugendMap() {

  if (mapJugend) {
    mapJugend.remove();
  }

  mapJugend = L.map("mapJugendherberge", {
    zoomControl: false
  }).setView([47.34818076654982, 8.52814863230054], 13);

  //  Karte
  var basemap = L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    { attribution: "© OpenStreetMap" }
  ).addTo(mapJugend);

  // Marker
 var marker = L.marker([47.34818076654982, 8.52814863230054]).addTo(mapJugend);
  marker.bindPopup("🏨 Jugendherberge").openPopup();

  //  Suche (nur EINMAL!)
  const geocoder = L.Control.geocoder({
    defaultMarkGeocode: false,
    collapsed: false,
    placeholder: "Ort suchen..."
  })
  .on('markgeocode', function (e) {
    const center = e.geocode.center;
    mapJugend.setView(center, 14);
  })
  .addTo(mapJugend);

  geocoder.setPosition("topleft");

  // ➕ Zoom (unter der Suche)
  L.control.zoom({
    position: "topleft"
  }).addTo(mapJugend);

  // Fix Anzeige
  setTimeout(() => {
    mapJugend.invalidateSize();
  }, 300);

}

function showContent(id) {

  document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
  document.getElementById(id).style.display = 'block';

  toggleMenu();

  if (id === 'postenlauf') {
    setTimeout(() => {
      initMap();
    }, 100);
  }

  //  NEU
  if (id === 'jugendherberge') {
    setTimeout(() => {
      initJugendMap();
    }, 100);
  }
}

var satellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}");

L.control.layers({
  "Karte": basemap,
  "Satellit": satellite
}).addTo(mapJugend);