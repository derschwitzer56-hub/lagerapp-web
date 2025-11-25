const STORAGE_KEY = "lagerapp_artikel";

function loadArtikel() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveArtikelList(liste) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(liste));
}

function addArtikel(artikel) {
    const list = loadArtikel();
    artikel.id = Date.now();
    list.push(artikel);
    saveArtikelList(list);
}

function deleteArtikel(id) {
    let list = loadArtikel();
    list = list.filter(a => a.id !== id);
    saveArtikelList(list);
}

function searchArtikel(query) {
    const list = loadArtikel();
    query = query.toLowerCase();
    return list.filter(a =>
        a.name.toLowerCase().includes(query) ||
        a.beschreibung.toLowerCase().includes(query)
    );
}
