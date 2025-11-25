const nameInput = document.getElementById("nameInput");
const descInput = document.getElementById("descInput");
const addButton = document.getElementById("addButton");
const searchInput = document.getElementById("searchInput");
const artikelListe = document.getElementById("artikelListe");
const themeToggle = document.getElementById("themeToggle");

// Dark Mode Logik
function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark-theme");
        themeToggle.checked = true;
    } else {
        document.body.classList.remove("dark-theme");
        themeToggle.checked = false;
    }
}
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    applyTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
}
themeToggle.addEventListener("change", () => {
    const theme = themeToggle.checked ? "dark" : "light";
    applyTheme(theme);
    localStorage.setItem("theme", theme);
});

// Duplikat-Modus
function getDuplikatModus() {
    const radios = document.getElementsByName("duplikatModus");
    for (const radio of radios) {
        if (radio.checked) return radio.value;
    }
    return "standard";
}

// Liste rendern
function renderArtikel(liste) {
    artikelListe.innerHTML = "";

    if (liste.length === 0) {
        artikelListe.innerHTML = "<p>Keine Artikel gefunden.</p>";
        return;
    }

    liste.forEach(artikel => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <div id="view-${artikel.id}">
                <h3>${artikel.name}</h3>
                <p>${artikel.beschreibung}</p>
                <button onclick="startEdit(${artikel.id})">✏️ Bearbeiten</button>
                <button onclick="handleDelete(${artikel.id})">🗑️ Löschen</button>
            </div>
            <div id="edit-${artikel.id}" style="display:none;">
                <input id="edit-name-${artikel.id}" value="${artikel.name}" />
                <input id="edit-beschr-${artikel.id}" value="${artikel.beschreibung}" />
                <button onclick="saveEdit(${artikel.id})">💾 Speichern</button>
                <button onclick="cancelEdit(${artikel.id})">❌ Abbrechen</button>
            </div>
        `;
        artikelListe.appendChild(div);
    });
}

// Artikel hinzufügen
function handleAdd() {
    const name = nameInput.value.trim();
    const beschreibung = descInput.value.trim();

    if (!name && !beschreibung) {
        alert("Bitte Name oder Beschreibung eingeben");
        return;
    }

    const liste = loadArtikel();
    const modus = getDuplikatModus();

    let bereitsVorhanden = false;

    if (modus === "standard") {
        bereitsVorhanden = liste.some(a =>
            a.name.toLowerCase() === name.toLowerCase() ||
            a.beschreibung.toLowerCase() === beschreibung.toLowerCase()
        );
    } else if (modus === "kombination") {
        bereitsVorhanden = liste.some(a =>
            a.name.toLowerCase() === name.toLowerCase() &&
            a.beschreibung.toLowerCase() === beschreibung.toLowerCase()
        );
    } else if (modus === "beschreibung") {
        bereitsVorhanden = liste.some(a =>
            a.beschreibung.toLowerCase() === beschreibung.toLowerCase()
        );
    }

    if (bereitsVorhanden) {
        alert("Ein Artikel mit diesen Daten existiert bereits!");
        return;
    }

    const artikel = {
        name: name || "Artikel_" + Date.now(),
        beschreibung: beschreibung
    };

    addArtikel(artikel);
    nameInput.value = "";
    descInput.value = "";
    renderArtikel(loadArtikel());
}

// Artikel löschen
function handleDelete(id) {
    deleteArtikel(id);
    renderArtikel(loadArtikel());
}

// Suche
function handleSearch() {
    const query = searchInput.value.trim();
    if (!query) {
        renderArtikel(loadArtikel());
    } else {
        renderArtikel(searchArtikel(query));
    }
}

// Bearbeiten
function startEdit(id) {
    document.getElementById(`view-${id}`).style.display = "none";
    document.getElementById(`edit-${id}`).style.display = "block";
}

function cancelEdit(id) {
    document.getElementById(`edit-${id}`).style.display = "none";
    document.getElementById(`view-${id}`).style.display = "block";
}

function saveEdit(id) {
    const newName = document.getElementById(`edit-name-${id}`).value.trim();
    const newDesc = document.getElementById(`edit-beschr-${id}`).value.trim();

    if (!newName && !newDesc) {
        alert("Name oder Beschreibung darf nicht leer sein.");
        return;
    }

    let artikelList = loadArtikel();
    const index = artikelList.findIndex(a => a.id === id);
    if (index === -1) return;

    artikelList[index].name = newName;
    artikelList[index].beschreibung = newDesc;

    saveArtikelList(artikelList);
    renderArtikel(artikelList);
}

// Init
addButton.addEventListener("click", handleAdd);
searchInput.addEventListener("input", handleSearch);
renderArtikel(loadArtikel());
