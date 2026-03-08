const flowerBases = ["Rose", "Lily", "Tulip", "Orchid", "Daisy", "Lotus", "Peony", "Iris", "Poppy", "Violet", "Zinnia", "Aster", "Dahlia", "Petal", "Lavender", "Sage", "Ivy", "Fern", "Hibiscus", "Jasmine"];
const flowerPrefixes = ["Golden", "Silver", "Midnight", "Lunar", "Solar", "Wild", "Mountain", "River", "Velvet", "Frost", "Crystal", "Radiant", "Shadow", "Neon", "Ethereal", "Arctic"];
const flowerMeanings = ["Symbol of Love", "Brings Peace", "Spirit of the Forest", "Hidden Wisdom", "Ancient Strength", "Pure Joy", "Night's Grace", "Morning Hope", "Eternal Beauty", "Silent Courage"];

function generateFlowers(count) {
    let collection = [];
    for (let i = 0; i < count; i++) {
        let p = flowerPrefixes[i % flowerPrefixes.length];
        let b = flowerBases[i % flowerBases.length];
        let m = flowerMeanings[i % flowerMeanings.length];
        collection.push({ name: `${p} ${b}`, meaning: m, id: 1000 + i });
    }
    return collection;
}

document.addEventListener("DOMContentLoaded", () => {
    const dataList = generateFlowers(2500);
    const results = document.getElementById("results");
    const searchInput = document.getElementById("searchInput");
    const countBadge = document.getElementById("nameCount");
    const alphabetNav = document.getElementById("alphabet");
    const themeBtn = document.getElementById("themeToggle");

    function displayItems(list) {
        results.innerHTML = "";
        countBadge.textContent = `Varieties found: ${list.length.toLocaleString()}`;

        list.slice(0, 60).forEach((item, index) => {
            let card = document.createElement("div");
            card.className = "card";
            const imageUrl = `https://loremflickr.com/320/240/flower,botany?lock=${item.id}`;
            
            card.innerHTML = `
                <img src="${imageUrl}" class="flower-pic" alt="${item.name}">
                <div class="card-content">
                    <div class="name">${item.name}</div>
                    <div class="meaning">"${item.meaning}"</div>
                    <span class="flower-id">#${item.id}</span>
                </div>
            `;
            results.appendChild(card);
        });
    }

    // Search
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = dataList.filter(f => f.name.toLowerCase().includes(query) || f.meaning.toLowerCase().includes(query));
        displayItems(filtered);
    });

    // Alphabet
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(l => {
        let span = document.createElement("span");
        span.textContent = l;
        span.onclick = () => { searchInput.value = ""; displayItems(dataList.filter(f => f.name.startsWith(l))); };
        alphabetNav.appendChild(span);
    });

    // Theme Cycler
    const themes = ["galaxy", "meadow", "sunset", "ocean"];
    const icons = ["🌌", "🌱", "🌇", "🌊"];
    let themeIdx = 0;

    themeBtn.onclick = () => {
        themeIdx = (themeIdx + 1) % themes.length;
        const choice = themes[themeIdx];
        themeBtn.textContent = icons[themeIdx];
        if (choice === "galaxy") document.body.removeAttribute("data-theme");
        else document.body.setAttribute("data-theme", choice);
    };

    displayItems(dataList);
});

