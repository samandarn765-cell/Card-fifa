const list = document.getElementById("list");
const form = document.getElementById("form");
const search = document.getElementById("search");

const API_URL = "http://localhost:3000/fottballers";

let Footballers = [];

// FETCH
async function getPlayers() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        Footballers = data;
        renderPlayers(Footballers);

    } catch (err) {
        console.error("Xatolik:", err);
    }
}

// RENDER (CARD STYLE)
function renderPlayers(players) {
    list.innerHTML = "";

    players.forEach(player => {
        const li = document.createElement("li");

        li.className =
        "w-[260px] bg-cyan-900 border border-gray-700 rounded-2xl p-4 flex flex-col gap-3 shadow-lg hover:scale-105 ";

        li.innerHTML = `
            <img src="${player.image}" class="w-full h-40 object-cover rounded-xl"/>

            <h2 class="text-lg text-white">${player.name}</h2>

            <p class="text-gray-400">Club: ${player.club}</p>
            <p class="text-gray-400">Age: ${player.age}</p>

            <div class="flex justify-between items-center">
               

                <button class="like bg-gray-700 px-2 py-1  hover:bg-green-500 transition">
                   <p class="text-red-500">Position: ${player.position}</p>
                </button>
            </div>
        `;

        const btn = li.querySelector(".like");
        btn.addEventListener("click", () => {
            btn.classList.toggle("bg-red-500");
        });

        list.append(li);
    });
}

// SEARCH
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const value = search.value.toLowerCase();

    const filtered = Footballers.filter(item =>
        item.name.toLowerCase().includes(value)
    );

    renderPlayers(filtered);
});

// INIT
getPlayers();