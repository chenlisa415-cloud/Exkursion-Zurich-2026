// ================================================
// PASSWÖRTER & LOGIN
// ================================================
var passwords = {

    "Team A": "1111",
    "Team B": "1212",
    "Team C": "2222",
    "Team D": "2323",
    "Team E": "4444"
};

function login() {
    let team = document.getElementById("team").value;
    let pass = document.getElementById("password").value;

    if (passwords[team] === pass) {
        document.getElementById("login").style.display = "none";
        showContent('jugendherberge');
        setTimeout(() => {
            initJugendMap();
        }, 100);
    } else {
        document.getElementById("loginError").innerText = "Falsches Passwort";
    }
}

function logout() {
    localStorage.clear();
    location.reload();
}

// ================================================
// UI FUNKTIONEN
// ================================================
function scrollToHeroTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("open");

    setTimeout(() => {
        if (typeof map !== "undefined") {
            map.invalidateSize();
        }
        if (typeof mapJugend !== "undefined") {
            mapJugend.invalidateSize();
        }
    }, 300);
}

    // Fullscreen toggling for the map
    function toggleMapFullscreen(mapId) {
        var mapEl = document.getElementById(mapId);
        if (!mapEl) return;
        var btn = document.querySelector('.map-full-btn[data-target="' + mapId + '"]');

        var entering = !mapEl.classList.contains('map-fullscreen');
        if (entering) {
            mapEl.classList.add('map-fullscreen');
            document.body.classList.add('no-scroll');
            if (btn) btn.classList.add('full-mode');
            if (btn) btn.textContent = '⤡';
        } else {
            mapEl.classList.remove('map-fullscreen');
            document.body.classList.remove('no-scroll');
            if (btn) btn.classList.remove('full-mode');
            if (btn) btn.textContent = '⤢';
        }

        // Leaflet needs to recalculate size after CSS change
        setTimeout(function(){
            try {
                if (mapId === 'map' && typeof map !== 'undefined' && map && map.invalidateSize) map.invalidateSize();
                if (mapId === 'mapJugendherberge' && typeof mapJugend !== 'undefined' && mapJugend && mapJugend.invalidateSize) mapJugend.invalidateSize();
            } catch(e){}
        }, 250);
    }

    // Allow ESC to close any fullscreen map
    document.addEventListener('keydown', function(e){
        if (e.key === 'Escape'){
            var fullscreenEls = document.querySelectorAll('.map-fullscreen');
            if (!fullscreenEls.length) return;
            fullscreenEls.forEach(function(el){ el.classList.remove('map-fullscreen'); });
            document.body.classList.remove('no-scroll');
            document.querySelectorAll('.map-full-btn').forEach(function(b){ b.classList.remove('full-mode'); b.textContent = '⤢'; });
            setTimeout(function(){
                try { if (typeof map !== 'undefined' && map && map.invalidateSize) map.invalidateSize(); } catch(e){}
                try { if (typeof mapJugend !== 'undefined' && mapJugend && mapJugend.invalidateSize) mapJugend.invalidateSize(); } catch(e){}
            }, 250);
        }
    });

// Menü schließen bei Klick
document.addEventListener('DOMContentLoaded', function() {
    const menuItems = document.querySelectorAll('.menu li');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const menu = document.getElementById("menu");
            menu.classList.remove("open");
        });
    });

    // Menü schließen beim Klick außerhalb
    document.addEventListener('click', function(event) {
        const menu = document.getElementById("menu");
        const burger = document.querySelector('.burger');
        const isClickOnMenu = menu.contains(event.target);
        const isClickOnBurger = burger.contains(event.target);
        
        if (!isClickOnMenu && !isClickOnBurger && menu.classList.contains("open")) {
            menu.classList.remove("open");
        }
    });
});

function scrollToHeroTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

// ================================================
// INHALTE ANZEIGEN
// ================================================
function showContent(id) {
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.getElementById(id).style.display = 'block';
    
    // Menü schließen
    const menu = document.getElementById("menu");
    if (menu.classList.contains("open")) {
        menu.classList.remove("open");
    }

    // Karten initialisieren
    if (id === 'postenlauf') {
        setTimeout(() => {
            initPostenlaufMap();
        }, 100);
    }
    if (id === 'jugendherberge') {
        setTimeout(() => {
            initJugendMap();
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
        question: `
        <p><strong>📸 Kreativ-Challenge</strong><br>
        Macht mit der Statue ein kreatives Gruppenfoto 🤩.<br>
        Seid originell, lustig oder dramatisch – alles ist erlaubt!<br>
        Sendet das Bild an Lisa als Beweis.</p>

        <p><strong>🔍 Zählen</strong><br>
        Wie viele Bänke gibt es hier? Zählt genau nach!</p>

        <p><strong>🧮 Rechnen</strong></p>
        <ol>
            <li>Addiert 5</li>
            <li>Subtrahiert 10</li>
            <li>Multipliziert mit 66</li>
            <li>Addiert 3</li>
            <li>Addiert 9</li>
            <li>Subtrahiert 10</li>
            <li>Addiert 2</li>
            <li>Subtrahiert 3</li>
            <li>Addiert 19</li>
            <li>Subtrahiert 8</li>
        </ol>

        <p><strong>🎯 Wichtig</strong><br>
        Nehmt die letzte Ziffer des Endergebnisses → das ist eure A-Zahl.<br>
        Setzt sie bei den Koordinaten unter A ein.</p>
    `,
        hasAnswer: true,
        answer: "2"


    },

    {
        name: "Posten B",
        lat: 47.369939,
        lng: 8.542510,
        question: `
        <p><strong>📸 Make it Meme</strong><br>
        Macht 3 Memes nach eurer Wahl – seid kreativ!<br>
        Wählt ein Meme aus, stellt es nach und schickt Lisa sowohl das Original-Meme als auch eure nachgestellte Version.</p>

        <p>Viel Spaß!</p>

        <p style="text-align:center;">
            <img src="https://i.pinimg.com/736x/73/8a/a3/738aa3bb8b830cf45257e1384dec90a0.jpg" 
            style="width:350px; display:block; margin:10px auto; border-radius:10px;">
        </p>
    `,
        hasAnswer: false
    },

    {
        name: "Posten C",
        lat: 47.36930756614949,
        lng: 8.54138042585028,
        question: `Geht zum Stadthaus Zürich und findet das Bild.
Macht ein Selfie damit und schickt es an Lisa.

<img src="C.jpeg" style="width:350px; display:block; margin:10px auto; border-radius:10px;">`
    },

    {
        name: "Posten D",
        lat: 47.371121,
        lng: 8.533633,
        question: `<p>📸 Kreativ-Challenge<br>
        Macht ein lustiges Gruppenfoto miteinander!<br>
        Schickt die Bilder an Lisa, jeweils mit der Nummer des Originalbildes und eurem nachgestellten Gruppenfoto.</p>

        <p><strong>📌 Regeln</strong></p>
        <ul>
            <li>Wählt 2 Vorlagenbilder, die ihr nachstellen möchtet.</li>
            <li>Bei diesen Bildern dürft ihr auch nur zu viert oder zu dritt sein.</li>
        </ul>

        <p><strong>👉 Zusatzpunkte</strong></p>
        <ul>
            <li>Stellt weitere Bilder nach – maximal 5 Zusatzbilder pro Gruppe.</li>
        </ul>

<img src="Foto_Challenge_2.png" style="width:350px; display:block; margin:10px auto; border-radius:10px;">
<img src="Foto_Challenge_1.png" style="width:350px; display:block; margin:10px auto; border-radius:10px;">
`
    },

    {
        name: "Posten E",
        lat: 47.372866,
        lng: 8.541071,
        question: `<p>🎥 Kreativaufgabe<br>
        Dreht eine 20-Sekunden-Werbung für die Exkursion und die Lehre bei swisstopo.<br>
        Ihr müsst das Video nicht schneiden, aber eure Idee mir mit einer Sprachnachricht sagen.<br>
        Sendet euer fertiges Video an Lisa. Das beste Video bekommt 5 Extrapunkte.</p>

        <p>Viel Spaß beim Filmen!</p>`
    },

    {
        name: "Posten F",
        lat: 47.37377948125531,
        lng: 8.541085198935049,
        question: `<p>🎵 TikTok-Challenge</p>

        <p>
        Macht ein Video eurer Wahl aus den Vorlagen und tanzt es nach.<br>
        Die Videos sind nur für die Challenge und werden nicht veröffentlicht.<br>
        Die Regeln für die TikTok-Challenge findet ihr unter den Regeln.<br>
        Achtung: Auch bei dieser Challenge könnt ihr Extra-Punkte sammeln.
        </p>

        <p><strong>📌 Vorlagen-Videos:</strong></p>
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
        question: `☕ Gönnt euch eine kurze Pause – ob TikTok, Instagram, Zigi oder einfach zusammen quatschen.<br>
        Sucht euch einen Platz, macht ein Foto von eurer kleinen Auszeit und schickt es an Lisa.</p>

        <p>Viel Spaß!</p>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKolyCtmv4aZ3J4lGkJ7TkZ1IoWJs14K-JBvyJiBUx4t4qZW7P" 
     style="width:350px; display:block; margin:10px auto; border-radius:10px;">`
    },

    {
        name: "Posten H",
        lat: 47.378198,
        lng: 8.540024,
        question: `<p>🗺️ Startet beim Blauen Engel, macht ein Bild zusammen mit dem Blauen Engel als Beweis und schickt es an Lisa mit dem Posten-Buchstaben.</p>

        <p>Geht geradeaus zu den Gleisen.<br>
        Auf der einen Seite seht ihr den Burger King, geht aber auf die gegenüberliegende Seite – nicht zum Burger King.</p>

        <p>Folgt den Gleisen:<br>
        Gleis 3 führt euch zur Europa-Allee.</p>

        <p>Lauft geradeaus, bis ihr die Bank seht, biegt rechts ab und findet das alte Schulhaus vom Berufsmaturitäts schule Zürich.</p>

        <p>Lauft weiter geradeaus bis zur Kreuzung, geht dort links, bis ihr den Velo-Stand erreicht.</p>

        <p>🔍 Zählt, wie viele Dächer es für die Velos gibt, und zieht 3 ab – das Ergebnis ist eure H-Zahl.</p>`,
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
        question: `<p>📸 Macht ein Beweisfoto mit der langen Stange und schickt es an Lisa.</p>

        <p>🔍 Wie viele Fussgängerstreifen gibt es an diesem Ort?</p>

        <p>🧮 Rechnet die Anzahl + 11.<br>
        Nehmt die erste Ziffer – das ist eure Lösung.</p>`,

        hasAnswer: true,
        answer: "2"
    },

    {
        name: "Posten K",
        lat: 47.376518,
        lng: 8.548554,
        question: `<p>🎤 Dreht ein Lip-Sync-Musikvideo zu diesem Lied (Zum ganzen lied).</p>

        <p>So wie ihr kreativ seid – seid originell und habt Spaß! :D</p>
        <a href="https://www.tiktok.com/@english.debate/video/7606993452294884629?is_from_webapp=1&sender_device=pc&web_id=7599658863033959958" target="_blank">Vorlage</a><br>
        `
    },

    {
        name: "Posten L",
        lat: 47.365346,
        lng: 8.546645,
        question: ` <p>📸 Macht ein Bild zusammen, wobei jeder etwas von der Oper nachmacht, und schickt es an Lisa.</p>  `
    },

    {
        name: "Posten M",
        lat: 47.37492136593936,
        lng: 8.53745867611296,
        question: `<p>👗 Stellt das teuerste Outfit her.<br>
        Eine Person aus der Gruppe muss es anziehen.</p>

        <p>📸 Macht Fotos davon.</p>

        <p>💰 Schickt zusätzlich ein Bild der Produkte mit Preisschild sowie die Gesamtsumme an Lisa.</p>
    `,
    },

    {
    name: "Posten N",
    lat: 47.368022548325335,
    lng: 8.540675813312726,
    question: `<p>📸 Car Spotting: Macht ein Foto mit dem teuersten Auto, das ihr finden könnt, und schickt es zusammen mit dem Kaufpreis an Lisa.</p>`
},

    {
    name: "Posten O",
    lat: 47.380339,
    lng: 8.531806,
    question: `
        Wo ist Walter? Findet diesen Ort, macht ein Selfie und schickt es an Lisa.
        <img src="O.jpeg" style="width:350px; display:block; margin:10px auto; border-radius:10px;">
    `
},

    {
        name: "Posten P",
        lat: 47.450402,
        lng: 8.567350,
        question: `<p>📸 Macht ein Foto, auf dem man ein Flugzeug im Hintergrund sieht.</p>

        <p>⭐ Diese Aufgabe bringt 20 Zusatzpunkte.</p>
    `
    }

];

/* -----------------------------
   Start-Rätsel (Zahlen-Code)
   - Jede Zahl wird einzeln geprüft
   - Sobald alle drei korrekt sind, erscheint das Ziel auf der Karte
   ----------------------------- */
var puzzleCodes = ["3", "7", "7", "1"]; // Standard-Code (einfach anpassbar)
var puzzleSolved = [false, false, false, false];
var targetMarker = null;
var targetLocation = { lat:  47.34559448066093, lng:8.536363694148626, name: 'Ziel' };

function checkPuzzleField(n) {
    var input = document.getElementById('puzzle' + n);
    var status = document.getElementById('puzzleStatus' + n);
    var val = input.value.trim();

    if (val === puzzleCodes[n - 1]) {
        puzzleSolved[n - 1] = true;
        status.textContent = '✓ Richtig';
        status.className = 'puzzle-status correct';
        input.disabled = true;
    } else {
        status.textContent = '✕ Falsch';
        status.className = 'puzzle-status false';
    }

    // Prüfen, ob alle gelöst sind
    if (puzzleSolved.every(Boolean)) {
        onPuzzleSolved();
    }
}

function onPuzzleSolved() {
    var msg = document.getElementById('puzzleMessage');
    msg.textContent = 'Alle Zahlen korrekt! Ziel wird angezeigt.';
    msg.className = 'puzzle-message success';

    // Ziel auf der Karte anzeigen
    if (typeof map !== 'undefined' && map) {
        if (targetMarker) map.removeLayer(targetMarker);
        targetMarker = L.marker([targetLocation.lat, targetLocation.lng], { title: targetLocation.name })
            .addTo(map)
            .bindPopup('<b>🎯 Ziel</b><br>Gut gemacht!')
            .openPopup();
        map.panTo([targetLocation.lat, targetLocation.lng]);
        // Overlay ausblenden
        var box = document.getElementById('startPuzzle');
        if (box) box.style.display = 'none';
        setTimeout(() => { if (map) map.invalidateSize(); }, 300);
    }
}


// ================================================
// POSTENLAUF KARTE
// ================================================
var map;
var current;
var tries = 0;

// -----------------------------
// Neues 9-stelliges Zahlenrätsel
// -----------------------------
// korrektes Beispiel (kann angepasst werden)
var correctCode = [25, 12, 21, 29];
var puzzleTries = 0;

function showPuzzle() {
    // Anzeige des Puzzle-Overlays
    var overlay = document.getElementById('startPuzzle');
    if (overlay) overlay.style.display = 'block';

    // Falls noch nicht befüllt: Eingabefelder erzeugen
    var container = document.getElementById('puzzle');
    if (!container) return;
    if (container.dataset && container.dataset.rendered === '1') return;

    var puzzleHTML = '<div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">';
    for (let i = 0; i < 4; i++) {
        puzzleHTML += `<input type="number" id="feld${i}" min="0" max="9" style="width:44px; padding:6px; text-align:center;" />`;
    }
    puzzleHTML += '</div>';
    puzzleHTML += '<div style="margin-top:8px;"><button onclick="checkCode()" style="background:#7bbae4;color:#fff;padding:8px 12px;border-radius:6px;border:none;">Prüfen</button></div>';

    container.innerHTML = puzzleHTML;
    if (container.dataset) container.dataset.rendered = '1';
    var res = document.getElementById('puzzleResult');
    if (res) res.textContent = '';
}

function checkCode() {
    var correct = 0;
    for (let i = 0; i < 4; i++) {
        var el = document.getElementById('feld' + i);
        var value = el ? el.value : '';
        if (parseInt(value, 10) === correctCode[i]) correct++;
    }

    var res = document.getElementById('puzzleResult');
    if (!res) return;

    if (correct === 4) {
        res.textContent = 'Glückwunsch! 🎉 Ziel wird angezeigt.';
        res.className = 'puzzle-message success';

        // Ziel auf der Karte anzeigen (einmalig)
        if (typeof map !== 'undefined' && map) {
            if (targetMarker) {
                map.removeLayer(targetMarker);
                targetMarker = null;
            }
            targetMarker = L.marker([targetLocation.lat, targetLocation.lng]).addTo(map)
                .bindPopup('Ziel: ' + (targetLocation.name || 'Ziel'))
                .openPopup();
            map.panTo([targetLocation.lat, targetLocation.lng]);
        }

        // Felder sperren
        for (let i = 0; i < 4; i++) {
            var el = document.getElementById('feld' + i);
            if (el) el.disabled = true;
        }

    } else {
        puzzleTries++;
        res.textContent = 'Falsch! Versuch: ' + puzzleTries + '/5';
        res.className = 'puzzle-message';

        if (puzzleTries >= 5) {
            res.textContent = 'Keine Versuche mehr! Das Rätsel ist gesperrt.';
            for (let i = 0; i < 4; i++) {
                var el = document.getElementById('feld' + i);
                if (el) el.disabled = true;
            }
        }
    }
}

// Warte auf Map-Initialisierung und füge Raketen-Marker hinzu (einmalig)
(function waitForMapAndAddRocket(){
    var attempts = 0;
    var iv = setInterval(function(){
        if (typeof map !== 'undefined' && map) {
            clearInterval(iv);
            try {
                var rocketIcon = L.divIcon({ className: 'custom-rocket',  iconSize: [36,36], iconAnchor: [18,18] });
                var start = posten && posten.length ? posten[0] : null;
                if (start) {
                    var rocket = L.marker([start.lat, start.lng], { icon: rocketIcon }).addTo(map);
                    rocket.bindTooltip('Start - Klick für Rätsel', { permanent: false, direction: 'top' });
                    rocket.on('click', function(){
                        showPuzzle();
                    });
                }
            } catch (e) {
                console.warn('Fehler beim Hinzufügen der Rakete:', e);
            }
        }
        attempts++;
        if (attempts > 30) clearInterval(iv);
    }, 250);
})();

function initPostenlaufMap() {
    if (map) {
        map.remove();
    }

    map = L.map("map", {
        zoomControl: false
    }).setView([47.3, 8.3], 8);

    const bounds = L.latLngBounds(
        [47.30, 8.48],
        [47.42, 8.60]
    );

    const paddedBounds = bounds.pad(0.3);

    map.setMinZoom(11);
    map.setMaxZoom(18);

    map.on("moveend", function () {
        if (!paddedBounds.contains(map.getCenter())) {
            map.panInsideBounds(paddedBounds, { animate: true });
        }
    });

    map.fitBounds(bounds);

    // Zoom Controls
    L.control.zoom({
        position: "topleft"
    }).addTo(map);

    // Basemap
    var basemap = L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        { attribution: "© OpenStreetMap" }
    );

    // Satellite Layer
    var satellite = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        { attribution: "Tiles © Esri" }
    );

    basemap.addTo(map);

    // Layer Control
    var baseMaps = {
        "🗺️ Karte": basemap,
        "🛰️ Satellit": satellite
    };
    L.control.layers(baseMaps, null, { position: 'topleft' }).addTo(map);

    // Marker hinzufügen
    posten.forEach((p, index) => {
        let letter = p.name.match(/[A-Z]$/)?.[0] || "";
        let isStart = p.name === 'Start';

        var markerHTML = `<div class="custom-marker">
            <div class="marker-circle${isStart ? ' start-marker' : ''}">
                ${isStart ? '🚀' : letter}
            </div>
        </div>`;

        var customIcon = L.divIcon({
            html: markerHTML,
            className: 'custom-icon',
            iconSize: [40, 40],
            iconAnchor: [20, 20],
            popupAnchor: [0, -20]
        });

        var marker = L.marker([p.lat, p.lng], { icon: customIcon }).addTo(map);

        marker.on('click', function() {
            current = index;
            updateTaskBox();
        });
    });

    current = 0;
    updateTaskBox();

    setTimeout(() => {
        map.invalidateSize();
    }, 300);
}

// Aufgabe anzeigen
function updateTaskBox() {
    if (current !== undefined && posten[current]) {
        var posten_data = posten[current];
        document.getElementById('taskTitle').textContent = posten_data.name;
        document.getElementById('taskText').innerHTML = posten_data.question;
        document.getElementById('answer').value = '';
        document.getElementById('result').textContent = '';
        document.getElementById('result').className = '';
        tries = 0;

        var input = document.getElementById('answer');
        var button = document.querySelector('#taskBox button');

        if (posten_data.hasAnswer) {
            input.style.display = 'block';
            button.style.display = 'block';
        } else {
            input.style.display = 'none';
            button.style.display = 'none';
        }
    }
}

// Antwort prüfen
function checkAnswer() {
    if (current === undefined || !posten[current]) return;

    var posten_data = posten[current];
    var userAnswer = document.getElementById('answer').value.trim().toLowerCase();
    var correctAnswer = posten_data.answer ? posten_data.answer.trim().toLowerCase() : '';

    var resultEl = document.getElementById('result');

    if (!posten_data.hasAnswer) {
        resultEl.textContent = '✅ Aufgabe erledigt! Weiter zum nächsten Posten!';
        resultEl.className = 'correct';
        return;
    }

    tries++;

    if (userAnswer === correctAnswer) {
        resultEl.textContent = '✅ Richtig! Glückwunsch!';
        resultEl.className = 'correct';
    } else {
        if (tries < 2) {
            resultEl.textContent = '❌ Leider falsch. Versuche es nochmal!';
            resultEl.className = 'false';
        } else {
            resultEl.textContent = `❌ Falsch. Die korrekte Antwort ist: ${correctAnswer}`;
            resultEl.className = 'false';
        }
    }
}

// JUGENDHERBERGE KARTE
var mapJugend;

function initJugendMap() {
    if (mapJugend) {
        mapJugend.remove();
    }

    mapJugend = L.map("mapJugendherberge").setView([47.358, 8.524], 13);

    var basemap = L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        { attribution: "© OpenStreetMap" }
    );

    var satellite = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        { attribution: "Tiles © Esri" }
    );

    basemap.addTo(mapJugend);

    L.control.layers({
        "🗺️ Karte": basemap,
        "🛰️ Satellit": satellite
    }, null, { position: 'topleft' }).addTo(mapJugend);

    // 🔍 SUCHFUNKTION
L.Control.geocoder({
    defaultMarkGeocode: false,
    position: "topright"
}).on('markgeocode', function(e) {

    var latlng = e.geocode.center;

    // 👉 Karte bewegt sich zum Ergebnis
    mapJugend.setView(latlng, 15);

}).addTo(mapJugend);

    L.marker([47.358, 8.524], {
        title: "Jugendherberge Zürich"
    }).addTo(mapJugend)
      .bindPopup("<b>Jugendherberge Zürich</b><br>Mutschellenstrasse 114<br>8038 Zürich")
      .openPopup();

    setTimeout(() => {
        mapJugend.invalidateSize();
    }, 300);
}