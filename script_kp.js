// Passwörter
var passwords = {
    "Test": "",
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

    {
        name: "Start",
        lat: 47.354707,
        lng: 8.551342,
        question: `Startpunkt:
Hier beginnt euer Postenlauf!`
    },


    {
        name: "Posten A",
        lat: 47.366072,
        lng: 8.541036,
        question: `📸 Kreativ-Challenge
Macht mit der Statue ein kreatives Gruppenfoto 🤩.
Seid originell, lustig oder dramatisch – alles ist erlaubt!
Sendet das Bild an Lisa als Beweis.

🔍 Zählen
Wie viele Bänke gibt es hier? Zählt genau nach!

🧮 Rechnen
1. Addiert 5
2. Subtrahiert 10
3. Multipliziert mit 66
4. Addiert 3
5. Addiert 9
6. Subtrahiert 10
7. Addiert 2
8. Subtrahiert 3
9. Addiert 19
10. Subtrahiert 8

🎯 Wichtig
Nehmt die letzte Ziffer des Endergebnisses → das ist eure A-Zahl.
Setzt sie bei den Koordinaten unter A ein.`,

        hasAnswer: true,
        answer: "2"

    },

    {
        name: "Posten B",
        lat: 47.369939,
        lng: 8.542510,
        question: `
📸 Make it Meme
Macht 3 Memes nach eurer Wahl – seid kreativ!
Es müssen 2 Fotos und 1 Video sein.
Wählt ein Meme aus, stellt es nach und schickt Lisa sowohl das Original-Meme als auch eure nachgestellte Version.

Viel Spaß

<img src="https://i.pinimg.com/736x/73/8a/a3/738aa3bb8b830cf45257e1384dec90a0.jpg" 
style="width:350px; display:block; margin:10px auto; border-radius:10px;">
`,
        hasAnswer: false
    },

    {
        name: "Posten C",
        lat: 47.36930756614949,
        lng: 8.54138042585028,
        question: `Geht zum Stadthaus Zürich und findet das Bild.
Macht ein Selfie damit und schickt es an Lisa.

<img src="" 
style="width:350px; display:block; margin:10px auto; border-radius:10px;">`
    },

    {
        name: "Posten D",
        lat: 47.371121,
        lng: 8.533633,
        question: `📸 Kreativ-Challenge
Macht ein lustiges Gruppenfoto miteinander!
Schickt die Bilder an Lisa, jeweils mit der Nummer des Originalbildes und eurem nachgestellten Gruppenfoto.

📌 Regeln
• Wählt 2 Vorlagenbilder, die ihr nachstellen möchtet.
• Bei diesen Bildern dürft ihr auch nur zu viert oder zu dritt sein.

👉 Zusatzpunkte
• Stellt weitere Bilder nach – maximal 5 Zusatzbilder pro Gruppe.

<img src="Foto_Challenge_2.png" style="width:350px; display:block; margin:10px auto; border-radius:10px;">
<img src="Foto_Challenge_1.png" style="width:350px; display:block; margin:10px auto; border-radius:10px;">
`
    },

    {
        name: "Posten E",
        lat: 47.372866,
        lng: 8.541071,
        question: `🎥 Kreativaufgabe
Dreht eine 20-Sekunden-Werbung für die Exkursion und die Lehre bei swisstopo.
Ihr müsst das Video nicht schneiden, aber eure Idee mir mit einer Sprachnachricht sagen.
Sendet euer fertiges Video an Lisa. Das beste Video bekommt 5 Extrapunkte.

Viel Spaß beim Filmen!`
    },

    {
        name: "Posten F",
        lat: 47.37377948125531,
        lng: 8.541085198935049,
        question: `TikTok-Challenge

Macht ein Video eurer Wahl aus den Vorlagen und tanzt es nach.  
Die Videos sind nur für die Challenge und werden nicht veröffentlicht.  
Die Regeln für die TikTok-Challenge findet ihr unter den Regeln.  
Achtung: Auch bei dieser Challenge könnt ihr Extra-Punkte sammeln.
📌 Vorlagen-Videos:
<a href="https://www.tiktok.com/@caxla_ss/video/7513609795610430742?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 1</a><br>
<a href="https://www.tiktok.com/@jasonli.999/video/7561256494746963231?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 2</a><br>
<a href="https://www.tiktok.com/@twixchay/video/7262376052016631045?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 3</a><br>
<a href="https://www.tiktok.com/@sigmababygronky/video/7578455730727013645?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 4</a><br>
<a href="https://www.tiktok.com/@iamflashhhh/video/7592074308684500238?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 5</a><br>
<a href="https://www.tiktok.com/@zlatkazlatkaz/video/7558731444953042194?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 6</a><br>
<a href="https://www.tiktok.com/@twice_tiktok_official/video/7485622930517347591?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 7</a><br>
<a href="https://www.tiktok.com/@adaraneeeeeeee/video/7547720542766288134?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 8</a><br>
<a href="https://www.tiktok.com/@juliaglowala/video/7580801867198844182?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 9</a><br>
<a href="https://www.tiktok.com/@kemartim_/video/7514302059399613718?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 10</a><br>
<a href="https://www.tiktok.com/@juliaglowala/video/7569333528664558870?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 11</a><br>
<a href="https://www.tiktok.com/@juliaglowala/video/7554869696231640353?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 12</a><br>
<a href="https://www.tiktok.com/@felixbrngs/video/7564040308493716756?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 13</a><br>
<a href="https://www.tiktok.com/@jteebp4/video/7308327029676543238?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 14</a><br>
<a href="https://www.tiktok.com/@spammsoff5726/video/7597032193910770966?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 15</a><br>
<a href="https://www.tiktok.com/@daalmightypat/video/7590161315654585630?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage 16</a><br>`



    },

    {
        name: "Posten G",
        lat: 47.375599,
        lng: 8.538644,
        question: `Gönnt euch eine kurze Pause ob TikTok, Instagram, Zigi oder einfach zusammen reden.
    Sucht euch einen Platz, macht ein Foto von eurer kleinen Auszeit und schickt es an Lisa.
    
    Viel Spass!
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKolyCtmv4aZ3J4lGkJ7TkZ1IoWJs14K-JBvyJiBUx4t4qZW7P" 
     style="width:350px; display:block; margin:10px auto; border-radius:10px;">`
    },

    {
        name: "Posten H",
        lat: 47.378198,
        lng: 8.540024,
        question: `Startet beim Blauen Engel, macht ein Bild zusammen mit dem Blauen Engel als Beweis und schickt es an Lisa mit dem Posten-Buchstaben.

Geht geradeaus zu den Gleisen.
Auf der anderen Seite seht ihr den Burger King, geht aber auf die gegenüberliegende Seite – nicht zum Burger King.

Folgt den Gleisen:
Gleis 1 führt euch zur Europa-Allee.

Lauft geradeaus, bis ihr die Bank seht, biegt rechts ab und findet das alte Schulhaus vom BBZ.

Lauft weiter geradeaus bis zur Kreuzung, geht dort links, bis ihr den Velo-Stand erreicht.

Zählt, wie viele Dächer es für die Velos gibt, und zieht 4 ab – das Ergebnis ist eure H-Zahl.`,
        hasAnswer: true,
        answer: "2"
    },

    {
        name: "Posten I",
        lat: 47.381691,
        lng: 8.535232,
        question: `Vom Schulhaus geht ihr den kürzesten Weg zum Gleis 32.
    
    Es müssen alle auf dem Video sein und es wird nicht geschnitten!
    
    Macht ein Video – die schnellste Gruppe bekommt 5 Punkte extra.
    
    Rechenaufgabe:
    32 – 31 = I-Zahl`,
        hasAnswer: true,
        answer: "1"

    },

    {
        name: "Posten J",
        lat: 47.370555,
        lng: 8.548625,
        question: `Macht ein Beweisfoto mit der langen Stange und schickt es an Lisa.

Wie viele Fussgänger gibt es an diesem Ort?

Rechnet die Anzahl + 11.
Nehmt die erste Ziffer – das ist eure Lösung.`,

        hasAnswer: true,
        answer: "2"
    },

    {
        name: "Posten K",
        lat: 47.376518,
        lng: 8.548554,
        question: `Dreht ein Lip-Sync-Musikvideo zu diesem Lied.
        so wie das seit kreative
        und viel spass :D
        <a href="https://www.tiktok.com/@english.debate/video/7606993452294884629?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage</a><br>
        `
    },

    {
        name: "Posten L",
        lat: 47.365346,
        lng: 8.546645,
        question: ` macht ein bild zussamen wie jeder et was nachtmacht von der oper und schickt es lisa  `
    },

    {
        name: "Posten M",
        lat: 47.370499,
        lng: 8.539156,
        question: `Stellt das teuerste Outfit her.
    Eine Person aus der Gruppe muss es anziehen.
    
    Macht Fotos davon.
    
    Schickt zusätzlich ein Bild der Produkte mit Preisschild sowie die Gesamtsumme an Lisa.`
    },

    {
        name: "Posten N",
        lat: 47.398118,
        lng: 8.533367,
        question: `Macht ein Foto als Beweis, dass ihr dort wart und schickt es Lisa.
    
    Welcher Weg ist der langsamste, um in die Mitte zu kommen? (1, 2, 3 oder 4)
    
    Lösung: ….. → das ist eure N-Zahl`
    },

    {
        name: "Posten O",
        lat: 47.380339,
        lng: 8.531806,
        question: `       `
    },

    {
        name: "Posten P",
        lat: 47.450402,
        lng: 8.567350,
        question: `Macht ein Foto, auf dem man ein Flugzeug im Hintergrund sieht.

Diese Aufgabe bringt 15 Zusatzpunkte.
    `
    }

];


// Init Map
function initMap() {

    if (map) {
        map.remove();
    }

    map = L.map("map", {
        zoomControl: false
    }).setView([47.3, 8.3], 8);




    // Dein eigentlicher Spielbereich
    const bounds = L.latLngBounds(
        [47.30, 8.48],
        [47.42, 8.60]
    );

    // 👉 Bounds künstlich vergrössern (Puffer!)
    const paddedBounds = bounds.pad(0.3); // 30% grösser

    map.setMinZoom(11);
    map.setMaxZoom(18);

    // Nur beim Bewegen begrenzen
    map.on("moveend", function () {
        if (!paddedBounds.contains(map.getCenter())) {
            map.panInsideBounds(paddedBounds, { animate: true });
        }
    });

    // Startposition
    map.fitBounds(bounds);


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
    L.control.layers(baseMaps, null, { position: 'topleft' }).addTo(map);


    //  Marker mit Buchstaben
    posten.forEach(p => {

        // Buchstaben aus dem Posten-Namen extrahieren, z.B. "Posten A" → "A"
        let letterMatch = p.name.match(/[A-Z]$/);
        let letter = letterMatch ? letterMatch[0] : "";

        // Blaues DivIcon mit Buchstabe
        let markerIcon = L.divIcon({
            className: 'custom-marker', // eigene CSS Klasse
            html: `<div class="marker-circle">${letter}</div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 30],
            popupAnchor: [0, -30]
        });

        let marker = L.marker([p.lat, p.lng], { icon: markerIcon }).addTo(map);

        let team = document.getElementById("team").value;
        let storageKey = "answers_" + team;
        let saved = JSON.parse(localStorage.getItem(storageKey)) || {};



        marker.bindPopup("<b>" + p.name + "</b>");

        marker.on("click", function () {

            current = p;

            document.getElementById("taskTitle").innerText = p.name;
            document.getElementById("taskText").innerHTML = p.question;

            let input = document.getElementById("answer");
            let button = document.querySelector("#taskBox button");

            if (p.hasAnswer) {
                input.style.display = "block";
                button.style.display = "block";
                input.value = saved[p.name] || "";
                input.disabled = !!saved[p.name]; // sperren, wenn schon beantwortet
            } else {
                input.style.display = "none";
                button.style.display = "none";
            }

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
// Quiz Antwort prüfen
function checkAnswer() {
    if (!current) return;

    let answer = document.getElementById("answer").value;
    let team = document.getElementById("team").value;

    // Speichername (z.B. answers_Team A)
    let storageKey = "answers_" + team;

    // Alte Daten holen
    let saved = JSON.parse(localStorage.getItem(storageKey)) || {};

    // Antwort speichern
    saved[current.name] = answer;
    localStorage.setItem(storageKey, JSON.stringify(saved));

    // Ergebnis anzeigen und Eingabe sperren
    document.getElementById("result").innerHTML = `
        <span style="color:green;">Gespeichert ✅</span><br>
        Richtige Antwort: <b>${current.answer || "Keine richtige Antwort"} </b>
    `;
    document.getElementById("answer").disabled = true; // Feld sperren
}

// Marker-Click: Gespeicherte Antworten laden
posten.forEach(p => {
    let marker = L.marker([p.lat, p.lng]).addTo(map);

    marker.on("click", function () {
        current = p;

        document.getElementById("taskTitle").innerText = p.name;
        document.getElementById("taskText").innerText = p.question;

        let team = document.getElementById("team").value;
        let storageKey = "answers_" + team;
        let saved = JSON.parse(localStorage.getItem(storageKey)) || {};

        document.getElementById("answer").value = saved[p.name] || "";
        document.getElementById("answer").disabled = !!saved[p.name]; // sperren, wenn schon beantwortet

        document.getElementById("result").innerHTML = saved[p.name]
            ? `Richtige Antwort: <b>${p.answer || "Keine richtige Antwort"}</b>`
            : "";
    });
});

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