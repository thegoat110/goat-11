const team = [];
const draftedNames = new Set();

const clubEl = document.getElementById("club");
const choicesEl = document.getElementById("choices");
const startBtn = document.getElementById("start");
const gameEl = document.getElementById("game");

startBtn.onclick = () => {
    gameEl.hidden = false;
    startBtn.style.display = "none";
    nextPack();
};

function getPacks() {
    const map = {};

    players.forEach(player => {
        const key = player.club + " " + player.era;

        if (!map[key]) {
            map[key] = [];
        }

        map[key].push(player);
    });

    return Object.keys(map).map(key => ({
        label: key,
        players: map[key]
    }));
}

function canPlacePlayer(player) {
    for (let pos of player.positions) {
        const slot = document.getElementById(pos);

        if (slot && !slot.classList.contains("filled")) {
            return true;
        }
    }

    return false;
}

function firstFreePosition(player) {
    for (let pos of player.positions) {
        const slot = document.getElementById(pos);

        if (slot && !slot.classList.contains("filled")) {
            return pos;
        }
    }

    return null;
}

function nextPack() {

    if (team.length >= 11) {
        clubEl.textContent = "🏆 Draft Complete!";
        choicesEl.innerHTML = "";
        return;
    }

    const packs = getPacks();

    const pack = packs[Math.floor(Math.random() * packs.length)];

    clubEl.textContent = pack.label;

    choicesEl.innerHTML = "";

    pack.players.forEach(player => {

        if (draftedNames.has(player.name)) return;

        const button = document.createElement("button");

        button.innerHTML =
            "<b>" + player.name + "</b><br>" +
            player.positions.join("/") +
            "<br>⭐ " + player.rating;

        button.onclick = () => {

            if (!canPlacePlayer(player)) {
                alert(player.name + " has no available position!");
                return;
            }

            const position = firstFreePosition(player);

            draftedNames.add(player.name);
            team.push(player);

            placePlayer(player, position);

            nextPack();

        };

        choicesEl.appendChild(button);

    });

}

function placePlayer(player, position) {

    const slot = document.getElementById(position);

    if (!slot) return;

    slot.classList.add("filled");

    slot.innerHTML =
        "<strong>" + player.name + "</strong><br>" +
        position +
        "<br>⭐ " + player.rating;

}