const modusButton = document.querySelector(".modus");



if (localStorage.getItem("modus")==="dark"){
    document.body.classList.add ("darkmode");
    modusButton.textContent = "Day Run";
}
modusButton.addEventListener("click", function() {
    document.body.classList.toggle("darkmode"); //fügt Darkmode hinzu oder entfernt sie
    if (document.body.classList.contains("darkmode")) { //prüft ob Darkomode aktiv
        modusButton.textContent = "Day Run"; // Buttonbeschriftung
        localStorage.setItem("modus", "dark"); //speichert Darkmodus wenn man die Seite ändert
    }

    else {
        modusButton.textContent = "Night Run";
        localStorage.setItem("modus", "light");
    }
});

/* Countdown bis zum Halbmarathon */
// Aktuelles Datum
const heute = new Date();
// Datum des Halbmarathons festlegen
const raceday = new Date(2027, 4, 9);

// Setzt die Uhrzeit des heutigen Datums auf Mitternacht
heute.setHours(0, 0, 0, 0);

// Berechnet die Differenz in Millisekunden, weil Java Tage in Milisekunden rechnet
const differenz = raceday - heute;

// Rechnet Millisekunden in Tage um und rundet
const resttage = Math.round(differenz / (1000 * 60 * 60 * 24));

// Sucht  HTML-Element ID resttage
const countdownAnzeige = document.querySelector("#resttage");

// Prüft, ob das Element auf der Seite vorhanden ist
if (countdownAnzeige) {
    countdownAnzeige.textContent = resttage;
}


// Ermittelt den richtigen Wochentag
const wochentag = heute.getDay();

// Erstellt eine Kopie des heutigen Datums
const montag = new Date(heute);

// Berechnet das Datum des Montags
if (wochentag === 0) {
    montag.setDate(heute.getDate() - 6);
} else {
    montag.setDate(heute.getDate() - wochentag + 1);
}

// Erstellt eine Kopie des Montags
const sonntag = new Date(montag);

// plus sechs Tage zum Montag
sonntag.setDate(montag.getDate() + 6);

// Formatiert das Datum mit Monat
const datumsformat = { day: "numeric", month: "long" };

// Wandelt in Text
const montagText = montag.toLocaleDateString("de-CH", datumsformat);
const sonntagText = sonntag.toLocaleDateString("de-CH", datumsformat);

// Sucht  ID wochenzeitraum
const wochenanzeige = document.querySelector("#wochenzeitraum");

// Zeigt den aktuellen Wochenzeitraum
if (wochenanzeige) {
    wochenanzeige.textContent = montagText + " bis " + sonntagText;
}

/* Trainingsplan einlesen */

// Lädt die JSON-Datei
fetch("trainingsplan.json")

    // Wandelt den Dateiinhalt in JavaScript-Daten um
    .then(function(response) {
        return response.json();
    })

    .then(function(daten) {

        // Filtert die Trainingseinheiten der aktuellen Woche
        const aktuelleTrainings = daten.filter(function(training) {
            const datum = new Date(training.datum + "T00:00:00");
            return datum >= montag && datum <= sonntag;
        });

        console.log(aktuelleTrainings);
        // Startwert für die Wochenkilometer
        let wochenkilometer = 0;

// Addiert die Kilometer aller aktuellen Trainingseinheiten
        aktuelleTrainings.forEach(function(training) {
            wochenkilometer += training.km;
        });

// Zeigt die Wochenkilometer im HTML an
        const kilometerAnzeige = document.querySelector("#wochenkilometer");

        if (kilometerAnzeige) {
            kilometerAnzeige.textContent = wochenkilometer;
        }
        // Sucht die Anzeige der Anzahl Trainingseinheiten
        const anzahlAnzeige = document.querySelector("#anzahltrainings");

// Zeigt die Anzahl der Trainingseinheiten an
        if (anzahlAnzeige) {
            anzahlAnzeige.textContent = aktuelleTrainings.length + " Trainingseinheiten";
        }
// Sucht alle Trainingskacheln im HTML
        const trainingskacheln = document.querySelectorAll(".trainingskachel");

// Geht jede Trainingskachel einzeln durch
        trainingskacheln.forEach(function(kachel, index) {

            // Ordnet der Kachel eine Trainingseinheit zu
            const training = aktuelleTrainings[index];

            // Prüft, ob eine Trainingseinheit vorhanden ist
            if (training) {
                kachel.querySelector("h3").textContent = training.tag;
                kachel.querySelector("h4").textContent = training.art;
                kachel.querySelector(".kilometerzahl").textContent = training.km;
                // Wandelt das JSON-Datum in ein JavaScript-Datum um
                const trainingsdatum = new Date(training.datum + "T00:00:00");

// Formatiert das Datum
                const kurzdatum = trainingsdatum.toLocaleDateString("de-CH", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "2-digit"
                });

// Zeigt das Datum in der Trainingskachel an
                kachel.querySelector(".trainingsdatum").textContent = kurzdatum;
                // Sucht den Trainingsbutton innerhalb der Kachel
                const statusButton = kachel.querySelector(".trainingsstatus");
                // Erstellt einen eindeutigen Speichernamen pro Trainingsdatum
                const speichername = "training-" + training.datum;
                // Prüft beim Laden der Seite, ob das Training erledigt wurde
                if (localStorage.getItem(speichername) === "erledigt") {
                    statusButton.classList.add("erledigt");
                    statusButton.textContent = "Done!";
                }

// Reagiert auf einen Klick
                statusButton.addEventListener("click", function() {

                    statusButton.classList.toggle("erledigt");

                    if (statusButton.classList.contains("erledigt")) {
                        statusButton.textContent = "Done!";
                        localStorage.setItem(speichername, "erledigt");
                    } else {
                        statusButton.textContent = "Let's go!";
                        localStorage.setItem(speichername, "offen");
                    }
                });
                // Hebt das heutige Training farblich hervor
                if (trainingsdatum.getTime() === heute.getTime()) {
                    kachel.classList.add("aktiv");
                }
            } else {
                kachel.hidden = true;
            }
        });
    });

